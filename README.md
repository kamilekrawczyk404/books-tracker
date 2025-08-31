# Book Tracker Application

This is a full-stack application for tracking books, built with React, TypeScript, and Node.js. The entire application
is containerized using Docker, which ensures a consistent and isolated environment for production.

## Technology Stack

* **Frontend**: React, TypeScript, Vite
* **Backend**: Node.js, TypeScript, Express
* **Database**: SQLite
* **Containerization**: Docker, Docker Compose

## Dockerized Environments

The application is configured to run in a production environment for a final build.

### Production Environment

The production environment is optimized for performance and a small footprint.

**Prerequisites:**

* Docker and Docker Compose installed on your machine.

**Database:**

* The SQLite database is initialized from a dump file and uses a named volume for persistent storage.

**Services:**

* `backend`: A multi-stage Docker build to create a lightweight production image. It communicates with the frontend
  internally.
* `frontend`: A multi-stage Docker build that uses Nginx to serve the static assets, resulting in a small and efficient
  final image. It is exposed on `http://localhost:3001`.
* `database`: A dedicated SQLite container with a persistent volume.

**Usage:**

1. Navigate to the root directory of the project.
2. Build and run the containers using the production Docker Compose file:

   ```
   docker compose up --build -d
   ```

## Ports

The following ports need to be available on your host machine to access the application:

* **Frontend**: `3001`
* **Backend**: `3000`