#!/bin/bash
set -euo pipefail

if [[ -f /opt/ugnailabs/env.sh ]]; then
  source /opt/ugnailabs/env.sh
fi

: "${ECR_URL:?}"
: "${AWS_REGION:?}"
: "${APP_PORT:?}"
: "${SECRET_ARN:?}"

IMAGE_TAG="${IMAGE_TAG:-latest}"
BIND_HOST="${BIND_HOST:-127.0.0.1}"
CONTAINER_NAME="ugnailabs"

aws ecr get-login-password --region "$AWS_REGION" \
  | docker login --username AWS --password-stdin "${ECR_URL%%/*}"

docker pull "${ECR_URL}:${IMAGE_TAG}"

TMP_ENV="$(mktemp)"
trap 'rm -f "$TMP_ENV"' EXIT

aws secretsmanager get-secret-value \
  --secret-id "$SECRET_ARN" \
  --region "$AWS_REGION" \
  --query SecretString \
  --output text \
  | jq -r '
      to_entries[]
      | "\(.key)=\(.value | tostring)"
    ' > "$TMP_ENV"

if docker ps -a --format '{{.Names}}' | grep -qx "$CONTAINER_NAME"; then
  docker rm -f "$CONTAINER_NAME"
fi
docker run -d \
  --name "$CONTAINER_NAME" \
  --restart unless-stopped \
  --env-file "$TMP_ENV" \
  -p "${BIND_HOST}:${APP_PORT}:${APP_PORT}" \
  -e PORT="$APP_PORT" \
  -e HOSTNAME=0.0.0.0 \
  "${ECR_URL}:${IMAGE_TAG}"

echo "deployed ${ECR_URL}:${IMAGE_TAG} on ${BIND_HOST}:${APP_PORT}"
