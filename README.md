# 🌟 PulsarChat - AI-Powered Conversational Platform

A modern, production-ready LLM-powered chatbot system with user authentication, persistent chat history, and seamless Docker deployment.

## 🚀 Quick Start

### Prerequisites

- Docker Desktop (Windows/Mac) or Docker Engine + Docker Compose (Linux)
- At least 8GB RAM (16GB recommended)
- 10GB free disk space

### Installation

1. **Clone the repository** (or create from scratch)

```bash
cd chatbot
```

2. **Create environment file**

```bash
# Copy example environment file
cp .env.example .env

# Edit .env and update SECRET_KEY (generate with: openssl rand -hex 32)
```

3. **Start all services**

```bash
docker-compose up -d
```

4. **Download LLM model** (first time only)

```bash
# Pull Llama 3.2 3B model (~2GB)
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b

# Alternative models:
# docker exec -it pulsarchat_ollama ollama pull phi3:mini
# docker exec -it pulsarchat_ollama ollama pull mistral:7b
```

5. **Access the application**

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

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: FastAPI, Python 3.11
- **Database**: PostgreSQL 16, Redis 7
- **AI**: Ollama with Llama 3.2
- **Deployment**: Docker Compose

## 📚 API Documentation

Visit http://localhost:8000/docs for interactive API documentation (Swagger UI).

## 🔧 Development Commands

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
```

## 🧪 Testing

### Backend

```bash
docker exec -it pulsarchat_backend pytest
```

### Frontend

```bash
docker exec -it pulsarchat_frontend npm test
```

## 📖 Project Structure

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
