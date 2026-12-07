# NodeWatch 📊
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![Nginx](https://img.shields.io/badge/nginx-%23009639.svg?style=for-the-badge&logo=nginx&logoColor=white)
![Prometheus](https://img.shields.io/badge/Prometheus-%23E6522C.svg?style=for-the-badge&logo=Prometheus&logoColor=white)
![Grafana](https://img.shields.io/badge/grafana-%23F46800.svg?style=for-the-badge&logo=grafana&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/github%20actions-%232671E5.svg?style=for-the-badge&logo=githubactions&logoColor=white)

## Description
Infrastructure monitoring application using Node.js, Express, and os module, responsible for collecting and exposing system metrics through customizable endpoints. The project integrates Prometheus and Grafana for metrics storage, visualization, and monitoring, along with an automated CI/CD pipeline for continuous integration and delivery.

## Prerequisites
Before running the project, make sure you have the following tools installed:

- Node.js and NPM.
- Docker and Docker Compose.
- Git for source code version control.

## Features 
- System metrics collection using the Node.js `os` module.
- Metrics exposure through HTTP endpoints using Express.js.
- Prometheus integration for metrics collection and storage.
- Grafana integration for dashboards and data visualization.
- CI/CD pipeline for automating the build and deployment process.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Development and route management |
| os Module | Operating system metrics collection |
| Prometheus | Metrics collection and storage |
| Grafana | Data visualization and monitoring |
| CI/CD | Continuous integration and delivery automation |
| Docker | Application and services containerization |

## Architecture
The application follows this workflow:

1. The Node.js application collects operating system information using the `os` module.
2. Express.js exposes this information through HTTP endpoints.
3. Prometheus periodically scrapes the application endpoints and stores the collected metrics.
4. Grafana uses Prometheus as a data source to build monitoring dashboards.
5. The CI/CD pipeline automates the application's integration, build, and delivery processes.
