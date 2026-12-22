#!/bin/bash
set -euo pipefail

APP_PORT="${app_port}"
APP_DOMAIN="${app_domain}"
ACME_EMAIL="${acme_email}"

apt-get update -y
apt-get install -y docker.io awscli jq curl postgresql-client debian-keyring debian-archive-keyring apt-transport-https
systemctl enable docker
systemctl start docker
usermod -aG docker ubuntu

curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' \
  | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' \
  | tee /etc/apt/sources.list.d/caddy-stable.list
apt-get update -y
apt-get install -y caddy

mkdir -p /opt/ugnailabs /etc/caddy
cat > /etc/caddy/upstream.caddy <<EOF
reverse_proxy 127.0.0.1:$${APP_PORT}
EOF
chmod 644 /etc/caddy/upstream.caddy

if [[ -n "$APP_DOMAIN" ]]; then
  if [[ -n "$ACME_EMAIL" ]]; then
    cat > /etc/caddy/Caddyfile <<EOF
{
  email $${ACME_EMAIL}
}
$${APP_DOMAIN} {
  encode gzip
  import /etc/caddy/upstream.caddy
}
www.$${APP_DOMAIN} {
  redir https://$${APP_DOMAIN}{uri} permanent
}
EOF
  else
    cat > /etc/caddy/Caddyfile <<EOF
$${APP_DOMAIN} {
  encode gzip
  import /etc/caddy/upstream.caddy
}
www.$${APP_DOMAIN} {
  redir https://$${APP_DOMAIN}{uri} permanent
}
EOF
  fi
else
  cat > /etc/caddy/Caddyfile <<EOF
:80 {
  encode gzip
  import /etc/caddy/upstream.caddy
}
EOF
fi
chmod 644 /etc/caddy/Caddyfile

systemctl enable caddy
systemctl restart caddy

cat > /opt/ugnailabs/env.sh <<EOF
export APP_PORT="$APP_PORT"
export APP_DOMAIN="$APP_DOMAIN"
export ACME_EMAIL="$ACME_EMAIL"
export BIND_HOST="127.0.0.1"
EOF

echo "ugnailabs bootstrap complete $(date -u)" > /var/log/ugnailabs-bootstrap.log
