variable "aws_region" {
  type    = string
  default = "ap-southeast-1"
}

variable "project_name" {
  type    = string
  default = "ugnailabs"
}

variable "environment" {
  type    = string
  default = "prod"
}

variable "ec2_instance_type" {
  type    = string
  default = "t3.small"
}

variable "ec2_root_volume_gb" {
  type    = number
  default = 30
}

variable "app_port" {
  type    = number
  default = 3023
}

variable "http_allowed_cidrs" {
  type    = list(string)
  default = ["0.0.0.0/0"]
}

variable "app_domain" {
  type    = string
  default = ""
}

variable "acme_email" {
  type    = string
  default = ""
}

variable "ecr_image_retention_count" {
  type    = number
  default = 10
}

variable "shared_vpc_name" {
  type    = string
  default = "x-court-cebu-prod"
}

variable "shared_public_subnet_name" {
  type    = string
  default = "x-court-cebu-prod-public"
}

variable "shared_rds_identifier" {
  type    = string
  default = "x-court-cebu-prod"
}

variable "shared_rds_security_group_name" {
  type    = string
  default = "x-court-cebu-prod-rds"
}

variable "shared_rds_master_username" {
  type    = string
  default = "xcourt"
}

variable "shared_rds_master_database" {
  type    = string
  default = "xcourt"
}

variable "app_database_name" {
  type    = string
  default = "ugnailabsco"
}

variable "app_database_username" {
  type    = string
  default = "ugnailabs"
}

variable "xcourt_state_path" {
  type    = string
  default = "/Users/kenn/Documents/Web Apps/x-court-cebu-files/x-court-cebu/terraform/terraform.tfstate"
}

variable "paypal_mode" {
  type    = string
  default = "sandbox"
}
