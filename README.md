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
docker compose up --build
```

Access the app locally:

- **Frontend**: http://localhost
- **API**: http://localhost/api
- **Health Check**: http://localhost/api/health

Stop and clean up:

```bash
docker compose down
```

🧹 To remove volumes and reset database:

```bash
docker compose down -v
```

---

---

## 🌍 Live Application

The application is deployed and running on AWS EC2. You can access it directly without any setup:

### 🔗 Access the App

- **Application URL**: http://ec2-18-117-151-223.us-east-2.compute.amazonaws.com
- **API Health Check**: http://ec2-18-117-151-223.us-east-2.compute.amazonaws.com/api/health

### 📱 How to Use the App

1. **Open the Application**: Visit the URL above in your web browser
2. **Register**: Create a new account by clicking "Register" and filling in your details
3. **Login**: Use your credentials to log into the application
4. **Manage Your Games**: Once logged in, you can:
   - ➕ Add new games to your library
   - 🏷️ Create and manage categories (e.g., Action, RPG, Strategy)
   - 🎮 Create and manage platforms (e.g., PC, PlayStation, Xbox)
   - ✏️ Edit existing games, categories, and platforms
   - 🗑️ Delete items you no longer need
   - 📊 View dashboard statistics about your game collection

### 🎯 Features Available

- **User Authentication**: Secure registration and login system
- **Game Library Management**: Add, edit, and delete games from your personal collection
- **Organization Tools**: Categorize games by genre and platform
- **Dashboard Analytics**: View statistics about your game collection
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Updates**: Changes are immediately reflected in the interface

### 🔒 Security Note

Your data is securely stored and each user has access only to their own game library.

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

## 🔍 Testing API

### Test with Live Deployment

```bash
# Health check
curl http://ec2-18-117-151-223.us-east-2.compute.amazonaws.com/api/health

# Register a new user
curl -X POST http://ec2-18-117-151-223.us-east-2.compute.amazonaws.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "email": "test@example.com", "password": "123456"}'

# Login
curl -X POST http://ec2-18-117-151-223.us-east-2.compute.amazonaws.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "123456"}'
```

### Test with Local Development

```bash
# Health check (local)
curl http://localhost/api/health

# Register (local)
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

### Current Live Deployment

- **Host**: AWS EC2 Instance
- **URL**: http://ec2-18-117-151-223.us-east-2.compute.amazonaws.com
- **Architecture**: Single EC2 instance running all services via Docker Compose
- **Services**: PostgreSQL, Node.js Backend, React Frontend, Nginx (all containerized)
- **Status**: ✅ Live and Running

### Deployment Architecture

- **Frontend**: React app served by Nginx
- **Backend**: Node.js Express API with Prisma ORM
- **Database**: PostgreSQL container
- **Reverse Proxy**: Nginx handling static files and API routing
- **Security**: JWT-based authentication, password hashing with bcrypt

### Monitoring

- Health check endpoint available at `/api/health`
- All services monitored via Docker container logs
- Automatic restart policies configured for high availability

---

## 🧯 Troubleshooting

- View logs: `docker-compose logs -f`
- Restart containers: `docker-compose restart`
- See running containers: `docker ps`
- Monitor resource usage: `docker stats`

---

## 👥 Author

- **Yuri Knebel**
