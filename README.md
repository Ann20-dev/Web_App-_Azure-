# Automated Web App Deployment Using Azure DevOps

This project is a simple Node.js + Express web app that is ready to be containerized with Docker and deployed through Azure DevOps to Azure App Service.

## Task 1 Coverage

- Automated CI/CD pipeline: `azure-pipelines.yml` runs whenever code is pushed to `main`.
- Azure Container Registry: the Docker image is built and pushed to ACR using the Docker registry service connection.
- Azure App Service deployment: the pipeline deploys the pushed container image to Azure App Service.
- Pipeline monitoring: the deployment stage runs a health check against `/api/health` and fails the pipeline if the deployed app is not healthy.
- DevOps concepts: this project demonstrates source control, CI validation, containerization, image registry storage, release automation, and deployment verification.

## What the Pipeline Does

1. Pulls code from GitHub.
2. Builds a Docker image from the app.
3. Runs a basic application validation check.
4. Pushes the image to Azure Container Registry.
5. Deploys the image to Azure App Service for Containers.
6. Monitors the deployed app using the `/api/health` endpoint.

## Project Structure

```text
.
├── public/              # Frontend files
├── src/                 # Express server
├── Dockerfile           # Container build instructions
├── azure-pipelines.yml  # Azure DevOps pipeline
└── package.json         # Node.js dependencies and scripts
```

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:3000`.

Health check:

```bash
curl http://localhost:3000/api/health
```

Run validation:

```bash
npm test
```

## Run with Docker

```bash
docker build -t azure-devops-web-app .
docker run -p 3000:3000 azure-devops-web-app
```

Open `http://localhost:3000`.

## Azure Setup

Create these Azure resources before running the pipeline:

- Azure Container Registry
- Azure App Service configured for Docker containers
- Azure DevOps project
- GitHub repository containing this code

## Azure DevOps Service Connections

Create two service connections in Azure DevOps:

- Azure Resource Manager service connection for deploying to App Service
- Docker Registry service connection for pushing to Azure Container Registry

Then update these variables in `azure-pipelines.yml`:

```yaml
azureSubscription: 'YOUR-AZURE-SERVICE-CONNECTION'
acrServiceConnection: 'YOUR-ACR-SERVICE-CONNECTION'
containerRegistry: 'YOUR_ACR_NAME.azurecr.io'
appName: 'YOUR-AZURE-WEB-APP-NAME'
appUrl: 'https://YOUR-AZURE-WEB-APP-NAME.azurewebsites.net'
```

## Connect GitHub to Azure Pipelines

1. Push this project to GitHub.
2. In Azure DevOps, create a new pipeline.
3. Select GitHub as the source.
4. Select this repository.
5. Choose the existing `azure-pipelines.yml` file.
6. Save and run the pipeline.

Every push to the `main` branch will build and deploy a new container image.

## Monitor the Pipeline

In Azure DevOps, open the pipeline run and check:

- Build stage: dependency install, validation, Docker build, and ACR push should pass.
- Deploy stage: App Service settings and container deployment should pass.
- Health check step: `Monitor deployment health` should return `Deployment health check passed.`

You can also verify the live app manually:

```bash
curl https://YOUR-AZURE-WEB-APP-NAME.azurewebsites.net/api/health
```
