resource "aws_instance" "website_server" {
  ami                    = "ami-0cfde0ea8edd312d4" #Ubuntu Linux 2 AMI
  instance_type          = "t2.micro"
  key_name               = "key-terraform"
  vpc_security_group_ids = [aws_security_group.website_sg.id]
  iam_instance_profile   = "ecr-ec2-role"

  tags = {
    Name        = "website-server"
    Provisioned = "Terraform"
    Cliente     = "Ciro"
  }
}

## Security Group
resource "aws_security_group" "website_sg" {
  name   = "website-sg"
  vpc_id = "vpc-021cf4550ea763844"
  tags = {
    Name        = "website-sg"
    Provisioned = "Terraform"
    Cliente     = "Ciro"
  }
}

resource "aws_vpc_security_group_ingress_rule" "allow_ssh" {
  security_group_id = aws_security_group.website_sg.id
  cidr_ipv4         = "177.70.163.254/32"
  from_port         = 22
  ip_protocol       = "tcp"
  to_port           = 22
}

resource "aws_vpc_security_group_ingress_rule" "allow_http" {
  security_group_id = aws_security_group.website_sg.id
  cidr_ipv4         = "0.0.0.0/0"
  from_port         = 80
  ip_protocol       = "tcp"
  to_port           = 80
}

resource "aws_vpc_security_group_ingress_rule" "allow_https" {
  security_group_id = aws_security_group.website_sg.id
  cidr_ipv4         = "0.0.0.0/0"
  from_port         = 443
  ip_protocol       = "tcp"
  to_port           = 443
}

resource "aws_vpc_security_group_egress_rule" "allow_all_outbound" {
  security_group_id = aws_security_group.website_sg.id

  cidr_ipv4   = "0.0.0.0/0"
  ip_protocol = -1
}

