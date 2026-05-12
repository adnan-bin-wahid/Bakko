# 🌟 PulsarChat - AI-Powered Conversational Platform

A modern, production-ready LLM-powered chatbot system with user authentication, persistent chat history, and seamless Docker deployment.

## 🚀 Quick Start

### Prerequisites

Before starting, ensure you have:

- **Docker Desktop** (Windows/Mac) or **Docker Engine + Docker Compose** (Linux)
  - Windows: [Download Docker Desktop](https://www.docker.com/products/docker-desktop)
  - Mac: [Download Docker Desktop](https://www.docker.com/products/docker-desktop)
  - Linux: Install via package manager
- **Minimum System Requirements**:
  - 8GB RAM (16GB recommended)
  - 10GB free disk space
  - Internet connection (for downloading Docker images and AI model)

**Verify Docker Installation:**

```bash
docker --version
docker-compose --version
```

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd chatbot
```

2. **Create environment file** (Optional - default values work out of the box)

```bash
# For production, create a .env file with custom settings
echo "SECRET_KEY=your-generated-secret-key-here" > .env
echo "DATABASE_URL=postgresql://pulsarchat:changeme123@postgres:5432/pulsarchat_db" >> .env
echo "REDIS_URL=redis://redis:6379/0" >> .env
echo "OLLAMA_BASE_URL=http://ollama:11434" >> .env
```

**Note**: The application works with default settings. Only customize for production deployment.

3. **Start all services**

```bash
docker-compose up -d
```

4. **Wait for services to start** (30-60 seconds)

```bash
# Check if all services are running
docker-compose ps

# All services should show "Up" and "healthy"
```

5. **Download LLM model** (first time only - ~2GB download)

```bash
# Pull Llama 3.2 3B model
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b

# This will take 5-10 minutes depending on your internet speed
```

**Alternative lightweight models:**

```bash
# Smaller model (~900MB) - faster but less capable
docker exec -it pulsarchat_ollama ollama pull phi3:mini

# Larger model (~4GB) - more capable but slower
docker exec -it pulsarchat_ollama ollama pull mistral:7b
```

6. **Access the application**

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

## 📋 Features

- ✅ JWT-based authentication
- ✅ Real-time streaming chat responses
- ✅ Persistent chat history per user
- ✅ Conversation management
- ✅ Modern responsive UI
- ✅ Docker containerization
- ✅ RESTful API with FastAPI
- ✅ PostgreSQL database
- ✅ Redis caching
  (all services)
  docker-compose logs -f

# View logs (specific service)

docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f ollama

# Restart specific service

docker-compose restart backend
docker-compose restart frontend

# Stop all services

docker-compose down

# Stop and remove all data (database, chat history, etc.)

docker-compose down -v

# Rebuild after code changes

docker-compose build backend frontend
docker-compose up -d

````

## 🐛 Troubleshooting

### Services won't start

```bash
# Check Docker is running
docker ps

# Check logs for errors
docker-compose logs

# Restart Docker Desktop and try again
````

### Port already in use

```bash
# Check what's using the port
# Windows: netstat -ano | findstr :3000
# Linux/Mac: lsof -i :3000

# Stop the conflicting process or change ports in docker-compose.yml
```

### Model download fails

```bash
# Check Ollama is running
docker-compose ps ollama

# Try pulling the model again
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b

# Check available space
docker system df
```

### Chat responses not working

```bash
# Verify model is loaded
docker exec -it pulsarchat_ollama ollama list

# Should show llama3.2:3b in the list
# If not, pull it again (step 5 above)
```

### Database connection errors

````bash
# Restart the database
docker-compose restart postgres

# Check database logs
docker-compose logs postgres

# Reset database (WARNING: deletes all data)
docker-compose down -v
docker-compose up -

```bash
# View logs
docker-compose logs -f

# Restart specific service
docker-compose restart backend

# Stop all services
docker-compose down

# Clean everything (including volumes)
docker-compose down -v

# Rebuild services
docker-compose up -d --build
````

## 🧪 Testing

See [MANUAL_TESTING.md](MANUAL_TESTING.md) for comprehensive manual testing guide covering all features.

### Quick Test

**Backend API:**

```bash
curl http://localhost:8000/health
```

**Create Test User & Login:**

```bash
# Register
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"Test123","full_name":"Test User"}'

# Login
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123"}'
```

**Frontend Testing:**

1. Open http://localhost:3000
2. Sign up with new account
3. Login and create a conversation
4. Send a message and verify AI responds
5. Logout and login again to verify history persists

## 📖 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Quick setup guide for new installations
- **[MANUAL_TESTING.md](MANUAL_TESTING.md)** - Comprehensive testing guide for all features
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture and design decisions
- **API Documentation** - http://localhost:8000/docs (Swagger UI)

## 📁 Project Structure

```
pulsarchat/
├── backend/          # FastAPI backend
├── frontend/         # Next.js frontend
├── docker-compose.yml
├── .env
└── README.md
```

## 🔐 Security

- Passwords hashed with bcrypt
- JWT tokens with short expiration
- CORS configured
- SQL injection protection via ORM
- Input validation with Pydantic

## 📝 License

MIT License

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

---

Built with ❤️ using modern web technologies
