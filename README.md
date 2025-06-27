# 🎮 Compass Games List

A fullstack application for managing a personal game library. Users can register, log in, and organize their games by categories and platforms, all with a responsive UI and RESTful backend.

---

## 🚀 Getting Started Locally

### 📦 Prerequisites

- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

### ▶️ Run with Docker

Clone the repository and start all services:

```bash
docker-compose up --build
```

Access the app locally:

- **Frontend**: http://localhost
- **API**: http://localhost/api
- **Health Check**: http://localhost/api/health

Stop and clean up:

```bash
docker-compose down
```

🧹 To remove volumes and reset database:

```bash
docker-compose down -v
```

---

---

## 🌍 Demo Online

- **Frontend:** http://ec2-18-222-115-86.us-east-2.compute.amazonaws.com/
- **API Health Check:**
  - http://ec2-18-222-115-86.us-east-2.compute.amazonaws.com/api/health
  - http://18.222.115.86/api/health

---

## 🧰 Tech Stack

### Frontend

- **React 19** with **Vite**
- **TypeScript**
- **Axios**, **React Router DOM**

### Backend

- **Node.js + Express**
- **TypeScript**
- **Prisma ORM** with SQLite (local) or PostgreSQL (prod)
- **JWT Authentication**
- **Bcrypt** for password hashing

### Database

- PostgreSQL 15 (Dockerized)

### DevOps / Infra

- Docker & Docker Compose
- Nginx (static + reverse proxy)
- AWS EC2 (for production)

---

## 🗂️ Project Structure

```
/
├── backend/                 # Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── prisma/          # Prisma schema and migrations
│   │   ├── middlewares/
│   │   └── utils/
│   └── Dockerfile
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── routes/
│   └── Dockerfile
├── nginx/                   # Nginx config for serving frontend and proxying API
│   └── default.conf
├── docker-compose.yml
└── README.md
```

---

## 🌐 API Overview

All endpoints are under `/api`.

### Auth

- `POST /api/auth/register` – Create account
- `POST /api/auth/login` – Login and receive token

### User

- `GET /api/user` – Get current user
- `PUT /api/user` – Update profile

### Games

- `GET /api/games`
- `POST /api/games`
- `PUT /api/games/:id`
- `DELETE /api/games/:id`

### Categories & Platforms

- `GET /api/categories` / `GET /api/platforms`
- `POST`, `PUT`, `DELETE` available for both

### Dashboard

- `GET /api/dashboard` – Game statistics

---

## 🔐 Auth

Uses **JWT tokens** for authentication.  
Send token in the `Authorization` header:

```
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## ⚙️ Environment Variables

Example for `backend/.env`:

```
DATABASE_URL=postgresql://user:password@postgres:5432/db
JWT_SECRET=your_secret_key
```

The `frontend` may also use `.env` if needed for proxying.

---

## 🔍 Testing API (via curl)

```bash
curl http://localhost/api/health

curl -X POST http://localhost/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "dev", "email": "dev@example.com", "password": "123456"}'
```

---

## 🧪 Testing Notes

- Prisma runs migrations automatically on container startup
- Nginx serves frontend and proxies API
- Static files are built once and served efficiently
- Health check endpoint: `/api/health`

---

## 🚀 Deployment

- Deployed on a **single EC2 instance**
- All services containerized via **Docker Compose**
- **PostgreSQL, Backend, Frontend, Nginx** in the same machine
- Accessible via EC2 public IP

---

## 🧯 Troubleshooting

- View logs: `docker-compose logs -f`
- Restart containers: `docker-compose restart`
- See running containers: `docker ps`
- Monitor resource usage: `docker stats`

---

## 👥 Author

- **Yago Ronchi**
