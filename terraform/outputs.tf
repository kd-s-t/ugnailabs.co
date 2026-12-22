output "app_public_ip" {
  value = aws_eip.app.public_ip
}

output "app_url" {
  value = var.app_domain != "" ? "https://${var.app_domain}" : "http://${aws_eip.app.public_ip}"
}

output "app_instance_id" {
  value = aws_instance.app.id
}

output "ecr_repository_url" {
  value = aws_ecr_repository.app.repository_url
}

output "secrets_manager_arn" {
  value = aws_secretsmanager_secret.app.arn
}

output "ci_iam_user" {
  value = aws_iam_user.ci.name
}

output "rds_endpoint" {
  value = data.aws_db_instance.shared.address
}

output "app_database_name" {
  value = var.app_database_name
}

output "database_url_hint" {
  value = "postgresql://${var.app_database_username}:****@${data.aws_db_instance.shared.address}:5432/${var.app_database_name}"
}
