<p align="center">
  <img src="docs/banner.svg" alt="Training Center REST API" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 20+" />
  <img src="https://img.shields.io/badge/Express-4.21-000000?style=flat-square&logo=express&logoColor=white" alt="Express 4.21" />
  <img src="https://img.shields.io/badge/Docker-Multi--Stage-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker Multi-Stage" />
  <img src="https://img.shields.io/badge/Deploy-Render-46E3B7?style=flat-square&logo=render&logoColor=0F172A" alt="Render Deploy" />
  <img src="https://img.shields.io/badge/License-MIT-1B365D?style=flat-square" alt="MIT License" />
</p>

RESTful backend service for an IT Training Center built with **Node.js** and **Express**. Provides server health monitoring, center metadata, course catalog listing with open-class filtering, course detail lookup, and case-insensitive course search using an immutable in-memory dataset.

---

## Architecture

<p align="center">
  <img src="docs/architecture.svg" alt="Request Processing Architecture" width="100%" />
</p>

```text
.
├── src/
│   ├── app.js                     # Express app, security headers, routing, error handling
│   ├── server.js                  # HTTP server entry point with graceful shutdown
│   ├── data/
│   │   ├── center.data.js         # Immutable training center metadata
│   │   └── courses.data.js        # Immutable course catalog array
│   ├── controllers/
│   │   ├── health.controller.js
│   │   ├── center.controller.js
│   │   └── course.controller.js
│   ├── routes/
│   │   ├── health.routes.js
│   │   ├── center.routes.js
│   │   └── course.routes.js       # Static /search declared before dynamic /:id
│   └── middlewares/
│       └── error.middleware.js    # Unified 404 and 500 JSON error responses
├── tests/
│   ├── health.test.js
│   ├── center.test.js
│   └── courses.test.js
├── docs/
│   ├── api-requests.http          # REST Client request suite
│   ├── postman_collection.json    # Importable Postman / Apidog collection
│   ├── architecture.svg
│   └── banner.svg
├── Dockerfile                     # Multi-stage Alpine production image (non-root)
├── render.yaml                    # Render Blueprint configuration
└── package.json
```

---

## Data Model

### Course

| Field | Type | Description |
| --- | --- | --- |
| `id` | `Number` | Unique positive integer course identifier |
| `courseName` | `String` | Course title |
| `duration` | `Number` | Total duration in hours |
| `tuition` | `Number` | Tuition fee (VND) |
| `description` | `String` | Detailed course summary |
| `status` | `Boolean` | Enrollment availability (`true` = open, `false` = closed) |

---

## API Reference

| Method | Endpoint | Query / Path Params | Description | Status Codes |
| --- | --- | --- | --- | --- |
| `GET` | `/health` | None | Verify server availability and timestamp | `200` |
| `GET` | `/api/center` | None | Retrieve training center name, address, phone, and email | `200` |
| `GET` | `/api/courses` | `status` (`true` \| `false`, optional) | List all courses or filter by enrollment status | `200`, `400` |
| `GET` | `/api/courses/search` | `name` (required string) | Case-insensitive search by `courseName` | `200`, `400` |
| `GET` | `/api/courses/:id` | `id` (positive integer) | Retrieve full details for a single course | `200`, `400`, `404` |

### Error Envelope

All error responses share a consistent JSON structure:

```json
{
  "success": false,
  "error": {
    "code": "COURSE_NOT_FOUND",
    "message": "Course with id 999 not found"
  }
}
```

---

## Local Development

### Prerequisites

- Node.js `>= 20.0.0`
- npm `>= 10.0.0`

### Setup & Run

```bash
git clone https://github.com/Thien21112005/cnpmm-19122026.git
cd cnpmm-19122026
npm install
npm start
```

Server starts at `http://localhost:3000` (configurable via `PORT`).

### Automated Tests

```bash
npm test
```

### Postman / REST Client

- Import `docs/postman_collection.json` into Postman or Apidog.
- Update the collection variable `baseUrl` to `http://localhost:3000` (local) or your deployed Render URL.
- Alternatively, run requests directly from `docs/api-requests.http` using VS Code REST Client.

---

## Docker

Build and run the production container locally:

```bash
docker build -t training-center-api .
docker run -d -p 3000:3000 --name training-center-api training-center-api
```

Verify health inside the container:

```bash
curl http://localhost:3000/health
```

---

## Deployment on Render

1. Connect `https://github.com/Thien21112005/cnpmm-19122026` in the [Render Dashboard](https://dashboard.render.com).
2. Create a new **Web Service** (or **Blueprint** using `render.yaml`) with:
   - **Runtime**: `Docker` (uses `./Dockerfile`) or `Node` (`npm install` / `npm start`)
   - **Health Check Path**: `/health`
   - **Environment Variables**: `NODE_ENV=production`
3. Live production instance: `https://training-center-api-yxik.onrender.com`
   - Health check: `https://training-center-api-yxik.onrender.com/health`
   - Center info: `https://training-center-api-yxik.onrender.com/api/center`
   - Courses: `https://training-center-api-yxik.onrender.com/api/courses`

---

## Author

- **Name**: Nguyen Ngoc Thien
- **Student ID**: 23110154
- **License**: [MIT](LICENSE)
