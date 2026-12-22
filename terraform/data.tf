data "aws_caller_identity" "current" {}

data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"]

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }

  filter {
    name   = "virtualization-type"
    values = ["hvm"]
  }
}

data "aws_vpc" "shared" {
  tags = {
    Name = var.shared_vpc_name
  }
}

data "aws_subnet" "public" {
  vpc_id = data.aws_vpc.shared.id

  tags = {
    Name = var.shared_public_subnet_name
  }
}

data "aws_db_instance" "shared" {
  db_instance_identifier = var.shared_rds_identifier
}

data "aws_security_group" "shared_rds" {
  name   = var.shared_rds_security_group_name
  vpc_id = data.aws_vpc.shared.id
}
