# AI Financial Inclusion Agent (SIH Project)

This repository contains the complete source code for the "AI Financial Inclusion Agent," a sophisticated, multi-agent system designed to enhance financial inclusivity for underserved populations in India. The project is built using a modern, scalable architecture suitable for a Smart India Hackathon.

## Table of Contents

- [Project Overview](#project-overview)
- [System Architecture](#system-architecture)
- [Monorepo Structure](#monorepo-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Running the Application](#running-the-application)
  - [Using Docker Compose (Recommended)](#using-docker-compose-recommended)
  - [Running Services Manually](#running-services-manually)
- [Running Offline Scripts](#running-offline-scripts)
- [Deployment](#deployment)
- [Key Features](#key-features)

## Project Overview

Our platform leverages a multi-agent system to provide fair credit scoring, fraud detection, and financial guidance. It utilizes both user-provided data and alternative data sources (via a simulated secure pipeline) to create a multi-dimensional trust profile, offering a seamless and transparent experience for users with varying levels of digital literacy.

## System Architecture

The system is designed as a modular monolith with specialized microservices, all managed within a single monorepo.

1.  **Frontend (`packages/1-webapp`)**: A React application providing the user interface for web-based onboarding, a USSD simulator, the loan dashboard, and the AI coach.
2.  **API Service (`packages/2-api-service`)**: A NestJS backend that acts as the **Orchestrator Agent**. It manages business logic, orchestrates calls to other services, handles database interactions, and exposes a webhook for the USSD gateway.
3.  **ML Service (`packages/3-ml-service`)**: A Python FastAPI service hosting specialized **Reasoning Agents**. It runs pre-trained ML models for predictive tasks like credit scoring and fraud detection.
4.  **Blockchain (`packages/4-blockchain`)**: A Hyperledger Fabric module for creating an immutable audit trail of key decisions, ensuring transparency and trust.
5.  **Offline Scripts (`scripts/`)**: Python scripts for operational tasks like indexing documents for the RAG pipeline.

## Monorepo Structure

We use `pnpm` workspaces to manage all our packages and services efficiently.

```
/ai-financial-inclusion-agent-sih/
├── packages/
│   ├── 1-webapp/        # React Frontend
│   ├── 2-api-service/   # NestJS Backend (Orchestrator)
│   ├── 3-ml-service/    # FastAPI ML Service (Reasoning Agents)
│   └── 4-blockchain/    # Hyperledger Fabric Chaincode
├── scripts/
│   ├── rag-indexer/     # Offline RAG pipeline script
│   └── data-anonymizer/ # Offline data anonymization script
└── infra/
    ├── docker-compose.yml # Local development setup
    └── gcp/               # GCP deployment configurations
```

## Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or later)
-   [pnpm](https://pnpm.io/installation) (as the package manager)
-   [Python](https://www.python.org/) (v3.9 or later)
-   [Docker](https://www.docker.com/get-started) and Docker Compose

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd ai-financial-inclusion-agent-sih
    ```

2.  **Set up environment variables:**
    Copy the example environment file and fill in your API keys and database credentials.
    ```bash
    cp .env.example .env
    ```

3.  **Install dependencies for all packages:**
    The `pnpm install` command will automatically install dependencies for all workspaces defined in the `pnpm-workspace.yaml` file.
    ```bash
    pnpm install
    ```

## Running the Application

### Using Docker Compose (Recommended)

This is the easiest way to get the entire stack running locally.

```bash
docker-compose up --build
```

This command will:
-   Build Docker images for the webapp, API service, and ML service.
-   Start containers for all services.
-   The webapp will be available at `http://localhost:5173`.
-   The API service will be available at `http://localhost:3000`.
-   The ML service will be available at `http://localhost:8000`.

### Running Services Manually

You can also run each service in a separate terminal from the root directory.

-   **Terminal 1: Run the API Service (NestJS)**
    ```bash
    pnpm start:api
    ```

-   **Terminal 2: Run the ML Service (FastAPI)**
    ```bash
    pnpm start:ml
    ```

-   **Terminal 3: Run the Webapp (React)**
    ```bash
    pnpm start:webapp
    ```

## Running Offline Scripts

The monorepo is set up to easily run the Python scripts.

-   **Train the ML Models:**
    This script will read the synthetic data and create the `.pkl` model files.
    ```bash
    pnpm train:ml
    ```

-   **Index the RAG Knowledge Base:**
    This script will chunk, embed, and store the documents from `scripts/rag-indexer/knowledge_base_docs` into your vector database. *Ensure your `.env` file has the correct `GEMINI_API_KEY` and `VECTOR_DB_CONNECTION_STRING`.*
    ```bash
    pnpm index:rag
    ```

## Deployment

The project is configured for deployment on Google Cloud Platform (GCP).
-   **API Service**: Deploys to **GCP App Engine**. Configuration is in `infra/gcp/app.yaml`.
-   **ML Service**: Deploys to **GCP Cloud Run**. Configuration is in `infra/gcp/cloud-run-service.yaml`.
-   **CI/CD**: GitHub Actions workflows in `.github/workflows/` automate the deployment process on pushes to the `main` branch.

## Key Features

-   **Multi-Channel Onboarding**: Supports both a rich web app and a USSD-based interface for maximum accessibility.
-   **Agentic AI System**: Uses an orchestrator agent to manage specialized reasoning agents for a modular and scalable design.
-   **Multi-Dimensional Scoring**: Goes beyond traditional metrics by incorporating alternative data, psychometrics, and community trust signals.
-   **Explainable AI (XAI)**: Provides clear, user-friendly explanations for all decisions.
-   **RAG-Powered AI Coach**: "Coach Mitra" provides personalized financial guidance grounded in a verified knowledge base.
-   **Immutable Audit Trail**: Uses Hyperledger Fabric to log critical decisions, ensuring transparency and preventing tampering.
