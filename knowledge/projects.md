# Projects

## ADT Config Platform (PFE – Final Year Project)
**Status:** In progress (2025–2026)
**Context:** Final year project at ESI, in partnership with ADT (Adria Business Technology)

A centralized web platform for managing microservices configurations, log centralization, and real-time service health monitoring across multiple environments (DEV, RCT, PP, PROD).

### What I built:
- **Backend:** Spring Boot REST API with JWT authentication, OpenAPI documentation, RFC 9457 error handling
- **Frontend:** React + TypeScript with interactive dashboards
- **Logs Module:** Full pipeline — Grafana Alloy (per-host agent) → Loki (central log storage, port 3100) → Spring Boot backend (proxies all queries) → React frontend
- **Provisioning Module:** Automated Grafana Alloy installation on remote hosts via Ansible playbooks triggered from the backend
- **Config Management:** Centralized management of microservice configurations across environments
- **Real-time Health Monitoring:** Service health checks and status dashboard
- **Interactive VM Canvas:** Visual map showing microservices as draggable nodes with animated connections, environment switching

### Key technical decisions:
- Loki is never exposed directly to the frontend — all queries go through Spring Boot backend for security
- Ansible uses SSH key auth + Vault for secrets management
- Jinja2 templates generate per-host Alloy configurations
- RBAC with ADMIN/DEVOPS roles
- Docker Compose for local test stack

### Technologies:
Spring Boot, React, TypeScript, Docker, Grafana Alloy, Loki, Ansible, PostgreSQL, JWT, Keycloak, Nginx

---

## Meal Tracker Deployment on Azure (3-Tier Architecture)
**Status:** Completed

Designed and deployed a full 3-tier architecture on Microsoft Azure.

### Architecture:
- **Frontend:** Nginx with Bootstrap interface
- **Backend:** Spring Boot REST API
- **Database:** MySQL

### Infrastructure:
- Provisioned with **Terraform** (virtual networks, VMs, Network Security Groups)
- Deployment automated with **Ansible** (service installation and configuration)
- Secure, modular, and fully reproducible infrastructure

### Technologies:
Azure, Terraform, Ansible, Spring Boot, MySQL, Nginx, Docker

---

## Banking Backend with CI/CD on EKS and GitOps
**Status:** Completed

Designed a production-grade banking backend with full CI/CD pipeline.

### What I built:
- **Backend:** Spring Boot with PostgreSQL database
- **Containerization:** Docker
- **Orchestration:** Kubernetes cluster on AWS EKS (Elastic Kubernetes Service)
- **CI/CD:** Jenkins pipeline with SonarQube static analysis and Trivy image security scanning
- **GitOps:** ArgoCD for production deployment management (traceability, scalability, high availability)

### Why this matters:
This architecture is adapted to critical banking sector requirements — fully auditable deployments, zero-downtime rollouts, and automated security scanning at every stage.

### Technologies:
Spring Boot, PostgreSQL, Docker, Kubernetes, AWS EKS, Jenkins, SonarQube, Trivy, ArgoCD, GitOps

---

## Premier League Player Rank Prediction with Machine Learning
**Status:** Completed

Built and deployed an ML model to predict Premier League player rankings.

### What I built:
- **Model:** Decision Tree classifier using Scikit-learn trained on player statistics
- **Web application:** Flask API serving predictions
- **Deployment:** Containerized with Docker, deployed on Azure for online access

### Technologies:
Python, Scikit-learn, Flask, Docker, Azure, Machine Learning

---

## Face Recognition Attendance System
**Status:** Completed (internship project at NewDev)

Real-time employee attendance tracking system using facial recognition.

### What I built:
- Employee registration with face capture
- ML model training on employee face data
- Real-time attendance tracking via live video stream
- Web dashboard to view attendance records

### Technologies:
Python, Flask, OpenCV, Scikit-learn, SQLite3, HTML5, CSS3, JavaScript
