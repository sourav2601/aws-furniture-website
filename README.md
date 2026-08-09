# AWS Furniture Website Deployment

A static furniture e-commerce frontend deployed on an Amazon EC2 Linux server using Nginx.

## Technologies

- HTML
- CSS
- JavaScript
- AWS EC2
- AWS VPC
- Internet Gateway
- Security Groups
- Linux
- Nginx
- Git & GitHub

## AWS Architecture

![AWS Architecture](architecture.png)

Internet
↓
Internet Gateway
↓
VPC
↓
Public Subnet
↓
EC2 Instance
↓
Nginx
↓
Furniture Website

## Deployment Steps

1. Created a custom VPC.
2. Created a public subnet.
3. Attached an Internet Gateway.
4. Configured a route table with an internet route.
5. Created a Security Group allowing HTTP and SSH access.
6. Launched an Amazon Linux EC2 instance.
7. Installed and configured Nginx.
8. Deployed the HTML, CSS and JavaScript files to the Nginx web directory.
9. Verified the website through the EC2 public IP.

## Live Demo

Deployed on AWS EC2

## Project Structure

- `index.html` — Website structure
- `style.css` — Website styling
- `script.js` — Website interactions
