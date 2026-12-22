resource "random_password" "app_db" {
  length  = 32
  special = false
}

resource "aws_secretsmanager_secret" "app" {
  name                    = "${local.name_prefix}/app"
  recovery_window_in_days = var.environment == "prod" ? 30 : 0

  tags = {
    Name = "${local.name_prefix}-app"
  }
}

resource "aws_secretsmanager_secret_version" "app" {
  secret_id = aws_secretsmanager_secret.app.id

  secret_string = jsonencode({
    DATABASE_URL         = "postgresql://${var.app_database_username}:${random_password.app_db.result}@${data.aws_db_instance.shared.address}:5432/${var.app_database_name}"
    PAYPAL_CLIENT_ID     = ""
    PAYPAL_CLIENT_SECRET = ""
    PAYPAL_MODE          = var.paypal_mode
    XCOURT_PLAYERS_URL   = "https://xcourtcebu.com/api/players"
    YUMIS_PLAYERS_URL    = "https://www.yumisintimateabode.com/api/players"
  })

  lifecycle {
    ignore_changes = [secret_string]
  }
}

resource "aws_secretsmanager_secret" "bootstrap" {
  name                    = "${local.name_prefix}/bootstrap"
  recovery_window_in_days = 0

  tags = {
    Name = "${local.name_prefix}-bootstrap"
  }
}
