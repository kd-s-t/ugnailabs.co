#!/bin/bash
set -euo pipefail

: "${AWS_REGION:?}"
: "${INSTANCE_ID:?}"
: "${BOOTSTRAP_SECRET:?}"
: "${XCOURT_STATE_PATH:?}"

MASTER_PASSWORD="$(python3 - "$XCOURT_STATE_PATH" <<'PY'
import json, sys
state = json.load(open(sys.argv[1]))
for resource in state.get("resources", []):
    if resource.get("type") == "random_password" and resource.get("name") == "rds":
        print(resource["instances"][0]["attributes"]["result"])
        raise SystemExit(0)
raise SystemExit("missing xcourt rds password in state")
PY
)"

SECRET_JSON="$(aws secretsmanager get-secret-value \
  --region "$AWS_REGION" \
  --secret-id "$BOOTSTRAP_SECRET" \
  --query SecretString \
  --output text)"

UPDATED_SECRET="$(MASTER_PASSWORD="$MASTER_PASSWORD" SECRET_JSON="$SECRET_JSON" python3 - <<'PY'
import json, os
secret = json.loads(os.environ["SECRET_JSON"])
secret["RDS_MASTER_PASSWORD"] = os.environ["MASTER_PASSWORD"]
print(json.dumps(secret))
PY
)"

aws secretsmanager put-secret-value \
  --region "$AWS_REGION" \
  --secret-id "$BOOTSTRAP_SECRET" \
  --secret-string "$UPDATED_SECRET" >/dev/null

PING=""
for _ in $(seq 1 60); do
  PING="$(aws ssm describe-instance-information \
    --region "$AWS_REGION" \
    --filters "Key=InstanceIds,Values=${INSTANCE_ID}" \
    --query 'InstanceInformationList[0].PingStatus' \
    --output text)"
  if [[ "$PING" == "Online" ]]; then
    break
  fi
  sleep 5
done

if [[ "$PING" != "Online" ]]; then
  echo "instance ${INSTANCE_ID} is not online in SSM" >&2
  exit 1
fi

REMOTE_FILE="$(mktemp)"
trap 'rm -f "$REMOTE_FILE"' EXIT

AWS_REGION="$AWS_REGION" BOOTSTRAP_SECRET="$BOOTSTRAP_SECRET" python3 - "$REMOTE_FILE" <<'PY'
import os, sys
path = sys.argv[1]
region = os.environ["AWS_REGION"]
secret = os.environ["BOOTSTRAP_SECRET"]
script = f"""set -eu
for i in $(seq 1 60); do
  if command -v psql >/dev/null && command -v python3 >/dev/null && command -v aws >/dev/null; then
    break
  fi
  sleep 5
done
if ! command -v psql >/dev/null || ! command -v python3 >/dev/null || ! command -v aws >/dev/null; then
  echo "psql python3 or awscli is missing" >&2
  exit 1
fi
SECRET=$(aws secretsmanager get-secret-value --region {region} --secret-id {secret} --query SecretString --output text)
eval "$(python3 - "$SECRET" <<'PY2'
import json, shlex, sys
secret = json.loads(sys.argv[1])
for key in [
    "RDS_HOST",
    "RDS_PORT",
    "RDS_MASTER_USERNAME",
    "RDS_MASTER_PASSWORD",
    "RDS_MASTER_DATABASE",
    "APP_DATABASE_NAME",
    "APP_DATABASE_USERNAME",
    "APP_DATABASE_PASSWORD",
]:
    print(f"{{key}}={{shlex.quote(secret[key])}}")
PY2
)"
export PGPASSWORD="$RDS_MASTER_PASSWORD"
psql -h "$RDS_HOST" -p "$RDS_PORT" -U "$RDS_MASTER_USERNAME" -d "$RDS_MASTER_DATABASE" -v ON_ERROR_STOP=1 -c "SELECT 1"
psql -h "$RDS_HOST" -p "$RDS_PORT" -U "$RDS_MASTER_USERNAME" -d "$RDS_MASTER_DATABASE" -v ON_ERROR_STOP=1 <<SQL
DO \\$\\$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = '$APP_DATABASE_USERNAME') THEN
    CREATE ROLE $APP_DATABASE_USERNAME LOGIN PASSWORD '$APP_DATABASE_PASSWORD';
  ELSE
    ALTER ROLE $APP_DATABASE_USERNAME LOGIN PASSWORD '$APP_DATABASE_PASSWORD';
  END IF;
END
\\$\\$;
SQL
DB_EXISTS=$(psql -h "$RDS_HOST" -p "$RDS_PORT" -U "$RDS_MASTER_USERNAME" -d "$RDS_MASTER_DATABASE" -tAc "SELECT 1 FROM pg_database WHERE datname='$APP_DATABASE_NAME'")
if [ "$DB_EXISTS" != "1" ]; then
  psql -h "$RDS_HOST" -p "$RDS_PORT" -U "$RDS_MASTER_USERNAME" -d "$RDS_MASTER_DATABASE" -v ON_ERROR_STOP=1 -c "CREATE DATABASE $APP_DATABASE_NAME OWNER $APP_DATABASE_USERNAME"
fi
psql -h "$RDS_HOST" -p "$RDS_PORT" -U "$RDS_MASTER_USERNAME" -d "$RDS_MASTER_DATABASE" -v ON_ERROR_STOP=1 -c "GRANT ALL PRIVILEGES ON DATABASE $APP_DATABASE_NAME TO $APP_DATABASE_USERNAME"
"""
open(path, "w").write(script)
PY

REMOTE_B64="$(base64 < "$REMOTE_FILE" | tr -d '\n')"

PARAMS="$(REMOTE_B64="$REMOTE_B64" python3 - <<'PY'
import json, os
b64 = os.environ["REMOTE_B64"]
print(json.dumps({
    "commands": [
        f"echo {b64} | base64 -d > /tmp/ugnailabs-bootstrap-db.sh",
        "bash /tmp/ugnailabs-bootstrap-db.sh",
        "rm -f /tmp/ugnailabs-bootstrap-db.sh",
    ]
}))
PY
)"

COMMAND_ID="$(aws ssm send-command \
  --region "$AWS_REGION" \
  --instance-ids "$INSTANCE_ID" \
  --document-name AWS-RunShellScript \
  --parameters "$PARAMS" \
  --query Command.CommandId \
  --output text)"

STATUS=""
for _ in $(seq 1 60); do
  if aws ssm get-command-invocation \
    --region "$AWS_REGION" \
    --command-id "$COMMAND_ID" \
    --instance-id "$INSTANCE_ID" \
    --query Status \
    --output text >/tmp/ugnailabs-ssm-status 2>/tmp/ugnailabs-ssm-status-err; then
    STATUS="$(cat /tmp/ugnailabs-ssm-status)"
  else
    STATUS="Pending"
  fi
  if [[ "$STATUS" == "Success" ]]; then
    rm -f /tmp/ugnailabs-ssm-status /tmp/ugnailabs-ssm-status-err
    exit 0
  fi
  if [[ "$STATUS" == "Failed" || "$STATUS" == "Cancelled" || "$STATUS" == "TimedOut" ]]; then
    aws ssm get-command-invocation \
      --region "$AWS_REGION" \
      --command-id "$COMMAND_ID" \
      --instance-id "$INSTANCE_ID" \
      --query '{Status:Status,Stderr:StandardErrorContent,Stdout:StandardOutputContent}' \
      --output json >&2
    rm -f /tmp/ugnailabs-ssm-status /tmp/ugnailabs-ssm-status-err
    exit 1
  fi
  sleep 5
done

rm -f /tmp/ugnailabs-ssm-status /tmp/ugnailabs-ssm-status-err
echo "database bootstrap timed out" >&2
exit 1
