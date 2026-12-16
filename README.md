<img width="1536" height="1024" alt="End-to-End DevOps GitOps Architecture" src="https://github.com/user-attachments/assets/43470e35-f389-4182-a1e5-32376c57e581" />
Project Description: End-to-End Full-Stack Application CI/CD with GitOps, Kubernetes & Observability on AWS



Project Overview##

Designed and implemented an end-to-end DevOps CI/CD pipeline for a full-stack web application using Node.js, Express.js, and MongoDB, with an HTML, CSS, and JavaScript frontend. The project automates application build, code quality analysis, containerization, deployment, and monitoring using modern DevOps and GitOps practices.

Project Structure##
 End-To-End-Full_STACK-CICD/
├── kubernetes/
|       └── argocd/
|             └── argocd.yml
├── prove/
|      ├── Argocd/
|      ├── EC2_INSTANCE/
│      ├── Email_Notification/
│      ├── MongoDb/
│      ├── Monitoring/
│      ├── app/
│      ├── docker/
│      ├── jenkins/
|      ├── kubernetes/
│      └── sonarqube/
├── public/
│      └── css/
│        └── style.css
├── src/
│   ├── db/
│   │   └── conn.js
│   ├── models/
│   │   └── register.js
│   ├── middleware/
|   |      └── auth.js
│   ├── __tests__/
│   │   └── app.test.js
│   └── app.js
|   └── index.js
|
├── templates/
│   ├── views/
|   |        ├── about.hbs
|   |        ├── index.hbs
|   |        ├── login.hbs
|   |        ├── logout.hbs
|   |        ├── register.hbs
|   |        └── safe.hbs
│   └── partials/
|             ├──header.hbs
|             └──navbar.hbs
│
├── .gitignore
├── Dockerfile
├── README.md 
├── jenkinsfile
├── package-lock.json
├── package.json
└── sonar-project.properties

Technologies Used##
- Cloud Infrastructure: AWS EC2
- Source Code Management: Git, GitHub
- CI/CD: Jenkins
- Code Quality: SonarQube
- Containerization: Docker, Docker Hub
- GitOps & Continuous Delivery: Argo CD
- Container Orchestration: Kubernetes (Minikube)
- Application Stack: HTML, CSS, JavaScript, Node.js, Express.js
- Database: MongoDB
- Monitoring & Observability: Prometheus, Grafana
- Notifications: Gmail

Key Responsibilities & Implementation##
1. Configured GitHub repositories for application source code and Kubernetes deployment manifests.
2. Developed an automated Jenkins CI/CD pipeline integrating GitHub, SonarQube, Docker, and Docker Hub.
3. Integrated SonarQube for static code analysis and code quality checks.
4. Implemented Docker-based containerization and pushed application images to Docker Hub.
5. Configured Gmail notifications to receive pipeline execution updates.
6. Implemented GitOps-based continuous delivery using Argo CD to synchronize Kubernetes manifests from GitHub.
7. Deployed the full-stack application on Kubernetes (Minikube), managing frontend, backend, and MongoDB workloads.
8. Configured Prometheus and Grafana for application infrastructure monitoring, metrics collection, and dashboard visualization.
9. Utilized AWS EC2 as the Jenkins agent/compute infrastructure for pipeline execution.

Project Workflow##

Developer → GitHub

Source code management

Jenkins → SonarQube

Build, CI pipeline and code quality

Docker → Docker Hub

Container image creation and publishing

GitHub Manifests → Argo CD

GitOps-based deployment synchronization

Kubernetes

Frontend + Node.js/Express + MongoDB

Prometheus + Grafana

Metrics collection and visualization

Gmail sends CI/CD pipeline notifications.

Key Outcomes##
- Automated CI/CD workflow.
- GitOps-driven Kubernetes deployment.
- Containerized full-stack application.
- Integrated database connectivity.
- Centralized monitoring and visualization.
- Automated email notifications.


📸 Project Evidence & Screenshots##

The following folders contain implementation evidence of the end-to-end DevOps project.

| Component | Evidence |
|---|---|
| Jenkins CI/CD | [View Screenshots](prove/jenkins/) |
| SonarQube | [View Screenshots](prove/sonarqube/) |
| Docker | [View Screenshots](prove/docker/) |
| Kubernetes | [View Screenshots](prove/kubernetes/) |
| MongoDB | [View Screenshots](prove/MongoDb/) |
| ArgoCD GitOps | [View Screenshots](prove/ArgoCD/) |
| AWS EC2 | [View Screenshots](prove/EC2_INSTANCE/) |
| Monitoring | [View Screenshots](prove/Monitoring/) |
| Email Notification | [View Screenshots](prove/Email_Notification/) |
| Application | [View Screenshots](prove/app/) |
