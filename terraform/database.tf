resource "aws_secretsmanager_secret_version" "bootstrap" {
  secret_id = aws_secretsmanager_secret.bootstrap.id

  secret_string = jsonencode({
    RDS_HOST              = data.aws_db_instance.shared.address
    RDS_PORT              = tostring(data.aws_db_instance.shared.port)
    RDS_MASTER_USERNAME   = var.shared_rds_master_username
    RDS_MASTER_DATABASE   = var.shared_rds_master_database
    APP_DATABASE_NAME     = var.app_database_name
    APP_DATABASE_USERNAME = var.app_database_username
    APP_DATABASE_PASSWORD = random_password.app_db.result
  })

  lifecycle {
    ignore_changes = [secret_string]
  }
}

resource "null_resource" "bootstrap_db" {
  triggers = {
    instance_id = aws_instance.app.id
    secret_arn  = aws_secretsmanager_secret.bootstrap.arn
    db_name     = var.app_database_name
    db_user     = var.app_database_username
  }

  provisioner "local-exec" {
    interpreter = ["/bin/bash", "-c"]
    command     = "${path.module}/scripts/bootstrap-db.sh"
    environment = {
      AWS_REGION          = var.aws_region
      INSTANCE_ID         = aws_instance.app.id
      BOOTSTRAP_SECRET    = aws_secretsmanager_secret.bootstrap.arn
      XCOURT_STATE_PATH   = var.xcourt_state_path
      RDS_MASTER_USERNAME = var.shared_rds_master_username
    }
  }

  depends_on = [
    aws_eip_association.app,
    aws_security_group_rule.rds_from_app,
    aws_secretsmanager_secret_version.bootstrap,
    aws_iam_role_policy.secrets_read,
    aws_iam_role_policy_attachment.ssm,
  ]
}
