# 🌟 PulsarChat - AI-Powered Conversational Platform

## Project Overview
**PulsarChat** is a modern, production-ready LLM-powered chatbot system with user authentication, persistent chat history, and seamless Docker deployment. Built with cutting-edge technology stack for scalability and performance.

---

## 🎯 Core Features

### 1. Authentication & User Management
- **JWT-based authentication** with secure token management
- User registration and login
- Password hashing using bcrypt
- Session management with refresh tokens
- Protected routes and middleware

### 2. AI Chat Interface
- Real-time chat interface with streaming responses
- Integration with open-source lightweight LLM (Ollama + Llama 3.2/Phi-3)
- Context-aware conversations
- Markdown rendering for formatted responses
- Loading states and error handling

### 3. Chat History Management
- Persistent storage of all conversations per user
- Conversation threads and sessions
- Search and filter chat history
- Export chat history (JSON/PDF)
- Delete specific conversations
- Timestamp tracking

### 4. Additional Features
- User profile management
- Dark/Light theme toggle
- Responsive design (mobile-first)
- Real-time typing indicators
- Message edit and delete functionality
- Rate limiting and API protection

---

## 🏗️ Technology Stack

### Frontend
- **Framework**: Next.js 14 (React 18) with TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Zustand or Redux Toolkit
- **API Client**: Axios with interceptors
- **Real-time**: Server-Sent Events (SSE) for streaming
- **Form Validation**: React Hook Form + Zod
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI (Python 3.11+)
- **Authentication**: JWT with python-jose
- **Password Hashing**: passlib with bcrypt
- **ORM**: SQLAlchemy 2.0
- **Migrations**: Alembic
- **Validation**: Pydantic V2
- **CORS**: fastapi-cors-middleware

### Database
- **Primary DB**: PostgreSQL 16 (production-ready)
- **Caching**: Redis 7 (session management, rate limiting)
- **Vector Store**: pgvector extension (optional for semantic search)

### AI/LLM Integration
- **LLM Server**: Ollama (serves local models)
- **Models**: 
  - Llama 3.2 (3B parameters) - Balanced performance
  - Phi-3 Mini (3.8B) - Fast inference
  - Mistral 7B - High quality responses
- **Integration**: LangChain for conversation chains
- **Streaming**: Server-Sent Events (SSE)

### DevOps & Deployment
- **Containerization**: Docker + Docker Compose
- **Reverse Proxy**: Nginx (production setup)
- **Environment Management**: docker-compose with .env files
- **Logging**: Structured logging with loguru
- **Monitoring**: Health check endpoints

---

## 📁 Project Structure

```
pulsarchat/
├── frontend/                      # Next.js frontend application
│   ├── src/
│   │   ├── app/                  # App router (Next.js 14)
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   ├── (dashboard)/
│   │   │   │   ├── chat/
│   │   │   │   ├── history/
│   │   │   │   └── profile/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/           # Reusable components
│   │   │   ├── ui/              # shadcn components
│   │   │   ├── chat/
│   │   │   │   ├── ChatInterface.tsx
│   │   │   │   ├── MessageBubble.tsx
│   │   │   │   ├── ChatInput.tsx
│   │   │   │   └── StreamingMessage.tsx
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   └── RegisterForm.tsx
│   │   │   └── layout/
│   │   │       ├── Sidebar.tsx
│   │   │       └── Header.tsx
│   │   ├── lib/                  # Utility functions
│   │   │   ├── api.ts           # API client
│   │   │   ├── auth.ts          # Auth utilities
│   │   │   └── utils.ts
│   │   ├── hooks/               # Custom React hooks
│   │   │   ├── useAuth.ts
│   │   │   ├── useChat.ts
│   │   │   └── useStreamingResponse.ts
│   │   ├── store/               # State management
│   │   │   ├── authStore.ts
│   │   │   └── chatStore.ts
│   │   └── types/               # TypeScript types
│   ├── public/
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── Dockerfile
│
├── backend/                      # FastAPI backend
│   ├── app/
│   │   ├── main.py              # FastAPI app entry point
│   │   ├── config.py            # Configuration management
│   │   ├── database.py          # Database connection
│   │   ├── dependencies.py      # Dependency injection
│   │   ├── models/              # SQLAlchemy models
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── conversation.py
│   │   │   └── message.py
│   │   ├── schemas/             # Pydantic schemas
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── auth.py
│   │   │   ├── chat.py
│   │   │   └── response.py
│   │   ├── api/                 # API routes
│   │   │   ├── v1/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── auth.py     # Login/Register
│   │   │   │   ├── chat.py     # Chat endpoints
│   │   │   │   ├── history.py  # History management
│   │   │   │   └── users.py    # User management
│   │   ├── services/            # Business logic
│   │   │   ├── __init__.py
│   │   │   ├── auth_service.py
│   │   │   ├── chat_service.py
│   │   │   ├── llm_service.py  # Ollama integration
│   │   │   └── history_service.py
│   │   ├── core/                # Core functionality
│   │   │   ├── security.py     # JWT, password hashing
│   │   │   ├── config.py       # Settings
│   │   │   └── exceptions.py   # Custom exceptions
│   │   └── middleware/          # Custom middleware
│   │       ├── auth.py
│   │       └── rate_limit.py
│   ├── alembic/                 # Database migrations
│   │   ├── versions/
│   │   └── env.py
│   ├── tests/                   # Unit & integration tests
│   ├── requirements.txt
│   ├── Dockerfile
│   └── alembic.ini
│
├── docker-compose.yml           # Multi-container orchestration
├── docker-compose.dev.yml       # Development override
├── docker-compose.prod.yml      # Production override
├── .env.example                 # Environment template
├── .env                         # Environment variables (git-ignored)
├── .gitignore
├── README.md                    # Setup instructions
└── nginx/                       # Nginx configuration
    ├── nginx.conf
    └── Dockerfile
```

---

## 🔧 Implementation Details

### 1. Database Schema

#### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    is_superuser BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
```

#### Conversations Table
```sql
CREATE TABLE conversations (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) DEFAULT 'New Conversation',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_archived BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_conversations_user_id ON conversations(user_id);
CREATE INDEX idx_conversations_created_at ON conversations(created_at DESC);
```

#### Messages Table
```sql
CREATE TABLE messages (
    id SERIAL PRIMARY KEY,
    conversation_id INTEGER REFERENCES conversations(id) ON DELETE CASCADE,
    role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    content TEXT NOT NULL,
    tokens_used INTEGER,
    model_name VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    metadata JSONB
);

CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX idx_messages_created_at ON messages(created_at);
```

### 2. Authentication Flow

#### Registration Flow
1. User submits username, email, password
2. Backend validates input (Pydantic)
3. Check if email/username already exists
4. Hash password with bcrypt (12 rounds)
5. Create user record in database
6. Return success response (no auto-login)

#### Login Flow
1. User submits credentials (email + password)
2. Backend validates input
3. Retrieve user from database by email
4. Verify password using bcrypt
5. Generate JWT access token (15 min expiry)
6. Generate JWT refresh token (7 days expiry)
7. Return tokens + user info

#### Token Refresh Flow
1. Client sends refresh token
2. Backend validates refresh token
3. Generate new access token
4. Return new access token

### 3. Chat Implementation

#### Message Flow
```
User Input → Frontend Validation → API Request → Backend Processing
     ↓
JWT Verification → Rate Limit Check → Save User Message to DB
     ↓
Forward to Ollama LLM → Stream Response (SSE) → Save Assistant Message
     ↓
Return Response to Frontend → Update UI → Store in Local State
```

#### Streaming Response (SSE)
```python
# Backend endpoint example
@router.post("/chat/stream")
async def stream_chat(
    request: ChatRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    async def event_generator():
        # Save user message
        conversation = get_or_create_conversation(db, user.id, request.conversation_id)
        user_message = save_message(db, conversation.id, "user", request.message)
        
        # Stream from Ollama
        full_response = ""
        async for chunk in llm_service.stream_chat(request.message, conversation):
            full_response += chunk
            yield f"data: {json.dumps({'chunk': chunk})}\n\n"
        
        # Save assistant message
        save_message(db, conversation.id, "assistant", full_response)
        yield f"data: {json.dumps({'done': True})}\n\n"
    
    return StreamingResponse(event_generator(), media_type="text/event-stream")
```

### 4. LLM Integration (Ollama)

#### Setup
```python
from langchain_community.llms import Ollama
from langchain.chains import ConversationChain
from langchain.memory import ConversationBufferMemory

class LLMService:
    def __init__(self):
        self.llm = Ollama(
            base_url="http://ollama:11434",
            model="llama3.2:3b",
            temperature=0.7
        )
    
    async def stream_chat(self, message: str, context: list):
        # Build context from previous messages
        memory = ConversationBufferMemory()
        for msg in context:
            if msg.role == "user":
                memory.chat_memory.add_user_message(msg.content)
            elif msg.role == "assistant":
                memory.chat_memory.add_ai_message(msg.content)
        
        # Stream response
        async for chunk in self.llm.astream(message):
            yield chunk
```

### 5. Frontend Implementation

#### Chat Interface Component
```typescript
// components/chat/ChatInterface.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/lib/api';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';

export default function ChatInterface() {
  const [messages, setMessages] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const { user } = useAuth();
  
  const handleSendMessage = async (content: string) => {
    // Add user message optimistically
    const userMessage = { role: 'user', content, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    
    setIsStreaming(true);
    
    // Stream assistant response
    const response = await fetch('/api/chat/stream', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({ message: content })
    });
    
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let assistantMessage = '';
    
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = JSON.parse(line.slice(6));
          if (data.chunk) {
            assistantMessage += data.chunk;
            setMessages(prev => {
              const newMessages = [...prev];
              const lastMsg = newMessages[newMessages.length - 1];
              if (lastMsg?.role === 'assistant' && lastMsg.isStreaming) {
                lastMsg.content = assistantMessage;
              } else {
                newMessages.push({
                  role: 'assistant',
                  content: assistantMessage,
                  isStreaming: true
                });
              }
              return newMessages;
            });
          }
        }
      }
    }
    
    setIsStreaming(false);
  };
  
  return (
    <div className="flex flex-col h-screen">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <MessageBubble key={idx} message={msg} />
        ))}
      </div>
      <ChatInput onSend={handleSendMessage} disabled={isStreaming} />
    </div>
  );
}
```

---

## 🐳 Docker Configuration

### docker-compose.yml
```yaml
version: '3.9'

services:
  # PostgreSQL Database
  postgres:
    image: postgres:16-alpine
    container_name: pulsarchat_db
    environment:
      POSTGRES_USER: ${DB_USER:-pulsarchat}
      POSTGRES_PASSWORD: ${DB_PASSWORD:-changeme123}
      POSTGRES_DB: ${DB_NAME:-pulsarchat_db}
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./scripts/init-db.sql:/docker-entrypoint-initdb.d/init.sql
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DB_USER:-pulsarchat}"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - pulsarchat_network

  # Redis Cache
  redis:
    image: redis:7-alpine
    container_name: pulsarchat_redis
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data
    ports:
      - "6379:6379"
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 3s
      retries: 5
    networks:
      - pulsarchat_network

  # Ollama LLM Server
  ollama:
    image: ollama/ollama:latest
    container_name: pulsarchat_ollama
    volumes:
      - ollama_data:/root/.ollama
    ports:
      - "11434:11434"
    environment:
      - OLLAMA_KEEP_ALIVE=24h
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              count: 1
              capabilities: [gpu]  # Optional: GPU support
    networks:
      - pulsarchat_network
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:11434/api/tags"]
      interval: 30s
      timeout: 10s
      retries: 3

  # FastAPI Backend
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: pulsarchat_backend
    environment:
      - DATABASE_URL=postgresql://${DB_USER:-pulsarchat}:${DB_PASSWORD:-changeme123}@postgres:5432/${DB_NAME:-pulsarchat_db}
      - REDIS_URL=redis://redis:6379/0
      - OLLAMA_BASE_URL=http://ollama:11434
      - SECRET_KEY=${SECRET_KEY:-your-super-secret-key-change-in-production}
      - ALGORITHM=HS256
      - ACCESS_TOKEN_EXPIRE_MINUTES=15
      - REFRESH_TOKEN_EXPIRE_DAYS=7
    volumes:
      - ./backend:/app
      - backend_cache:/app/.cache
    ports:
      - "8000:8000"
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
      ollama:
        condition: service_healthy
    networks:
      - pulsarchat_network
    command: uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

  # Next.js Frontend
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: pulsarchat_frontend
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:8000
      - NODE_ENV=development
    volumes:
      - ./frontend:/app
      - /app/node_modules
      - /app/.next
    ports:
      - "3000:3000"
    depends_on:
      - backend
    networks:
      - pulsarchat_network
    command: npm run dev

  # Nginx Reverse Proxy (Production)
  nginx:
    image: nginx:alpine
    container_name: pulsarchat_nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
      - ./nginx/ssl:/etc/nginx/ssl:ro
    depends_on:
      - frontend
      - backend
    networks:
      - pulsarchat_network
    profiles:
      - production

volumes:
  postgres_data:
  redis_data:
  ollama_data:
  backend_cache:

networks:
  pulsarchat_network:
    driver: bridge
```

### Backend Dockerfile
```dockerfile
# backend/Dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    postgresql-client \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create non-root user
RUN useradd -m -u 1000 appuser && chown -R appuser:appuser /app
USER appuser

# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8000/health || exit 1

# Run migrations and start server
CMD alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Frontend Dockerfile
```dockerfile
# frontend/Dockerfile
FROM node:20-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Expose port
EXPOSE 3000

# Development mode
CMD ["npm", "run", "dev"]

# Production build (uncomment for production)
# RUN npm run build
# CMD ["npm", "start"]
```

---

## 🚀 Quick Start Guide

### Prerequisites
- Docker Desktop (Windows/Mac) or Docker Engine + Docker Compose (Linux)
- At least 8GB RAM (16GB recommended for LLM models)
- 10GB free disk space

### Installation Steps

#### 1. Clone or Create Project Structure
```bash
mkdir pulsarchat
cd pulsarchat
```

#### 2. Create Environment File
```bash
# Create .env file
cat > .env << EOF
# Database
DB_USER=pulsarchat
DB_PASSWORD=SecurePassword123!
DB_NAME=pulsarchat_db

# Backend
SECRET_KEY=$(openssl rand -hex 32)
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7

# Ollama
OLLAMA_BASE_URL=http://ollama:11434
DEFAULT_MODEL=llama3.2:3b

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:8000
EOF
```

#### 3. Start All Services
```bash
# Start all containers
docker-compose up -d

# View logs
docker-compose logs -f

# Check status
docker-compose ps
```

#### 4. Download LLM Model (One-time setup)
```bash
# Pull Llama 3.2 3B model (lightweight, ~2GB)
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b

# Alternative: Phi-3 Mini (faster, ~2.3GB)
docker exec -it pulsarchat_ollama ollama pull phi3:mini

# Alternative: Mistral 7B (better quality, ~4.1GB)
docker exec -it pulsarchat_ollama ollama pull mistral:7b
```

#### 5. Initialize Database
```bash
# Run migrations
docker exec -it pulsarchat_backend alembic upgrade head

# Create admin user (optional)
docker exec -it pulsarchat_backend python scripts/create_admin.py
```

#### 6. Access Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Ollama**: http://localhost:11434

### Common Docker Commands
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (clean slate)
docker-compose down -v

# Rebuild specific service
docker-compose up -d --build backend

# View logs for specific service
docker-compose logs -f frontend

# Execute command in container
docker exec -it pulsarchat_backend bash

# Restart single service
docker-compose restart backend
```

---

## 📋 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh` - Refresh access token
- `POST /api/v1/auth/logout` - Logout user
- `GET /api/v1/auth/me` - Get current user

### Chat
- `POST /api/v1/chat/message` - Send message (sync)
- `POST /api/v1/chat/stream` - Send message (streaming)
- `GET /api/v1/chat/conversations` - List user conversations
- `POST /api/v1/chat/conversations` - Create new conversation
- `DELETE /api/v1/chat/conversations/{id}` - Delete conversation

### History
- `GET /api/v1/history/conversations/{id}/messages` - Get conversation messages
- `GET /api/v1/history/search` - Search messages
- `GET /api/v1/history/export/{id}` - Export conversation
- `DELETE /api/v1/history/messages/{id}` - Delete message

### User
- `GET /api/v1/users/profile` - Get user profile
- `PUT /api/v1/users/profile` - Update profile
- `PUT /api/v1/users/password` - Change password

---

## 🔐 Security Best Practices

1. **Environment Variables**: Never commit `.env` file
2. **Password Hashing**: bcrypt with 12 rounds
3. **JWT Tokens**: Short-lived access tokens (15 min)
4. **HTTPS**: Use SSL/TLS in production
5. **Rate Limiting**: Implement on API routes
6. **SQL Injection**: Use parameterized queries (SQLAlchemy ORM)
7. **CORS**: Configure allowed origins
8. **Input Validation**: Pydantic schemas
9. **Secrets Management**: Use Docker secrets in production

---

## 📊 Performance Optimizations

1. **Database Indexing**: Add indexes on frequently queried columns
2. **Connection Pooling**: SQLAlchemy engine pool
3. **Redis Caching**: Cache user sessions and frequent queries
4. **Lazy Loading**: Pagination for chat history
5. **Message Streaming**: SSE for real-time responses
6. **Model Selection**: Use 3B parameter models for speed
7. **Docker Optimization**: Multi-stage builds for production

---

## 🧪 Testing Strategy

### Backend Tests
```bash
# Run pytest
docker exec -it pulsarchat_backend pytest

# With coverage
docker exec -it pulsarchat_backend pytest --cov=app tests/
```

### Frontend Tests
```bash
# Run Jest tests
docker exec -it pulsarchat_frontend npm test

# E2E with Playwright
docker exec -it pulsarchat_frontend npm run test:e2e
```

---

## 🎨 UI/UX Features

1. **Responsive Design**: Mobile-first approach
2. **Dark Mode**: System preference detection
3. **Markdown Support**: Render code blocks, lists, etc.
4. **Syntax Highlighting**: For code snippets
5. **Loading States**: Skeleton screens
6. **Error Handling**: User-friendly error messages
7. **Accessibility**: ARIA labels, keyboard navigation

---

## 🚢 Production Deployment

### Option 1: Docker Swarm
```bash
docker swarm init
docker stack deploy -c docker-compose.prod.yml pulsarchat
```

### Option 2: Kubernetes
```bash
kubectl apply -f k8s/
```

### Option 3: Cloud Platforms
- **AWS**: ECS + RDS + ElastiCache
- **Google Cloud**: Cloud Run + Cloud SQL
- **Azure**: Container Instances + PostgreSQL

---

## 📈 Monitoring & Logging

1. **Application Logs**: Loguru (Python), Winston (Node.js)
2. **Metrics**: Prometheus + Grafana
3. **Health Checks**: `/health` endpoint
4. **Error Tracking**: Sentry integration
5. **Performance**: New Relic or DataDog

---

## 🔄 Future Enhancements

- [ ] Multi-language support (i18n)
- [ ] Voice input/output
- [ ] File upload and analysis
- [ ] Conversation sharing
- [ ] Admin dashboard
- [ ] Usage analytics
- [ ] Model fine-tuning interface
- [ ] Plugin system
- [ ] Mobile app (React Native)
- [ ] WebSocket support for real-time updates

---

## 📚 Dependencies

### Backend (requirements.txt)
```txt
fastapi==0.109.0
uvicorn[standard]==0.27.0
sqlalchemy==2.0.25
alembic==1.13.1
psycopg2-binary==2.9.9
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
python-multipart==0.0.6
pydantic==2.5.3
pydantic-settings==2.1.0
langchain==0.1.0
langchain-community==0.0.10
redis==5.0.1
httpx==0.26.0
loguru==0.7.2
```

### Frontend (package.json)
```json
{
  "dependencies": {
    "next": "14.1.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "typescript": "5.3.3",
    "tailwindcss": "3.4.1",
    "zustand": "4.5.0",
    "axios": "1.6.5",
    "react-hook-form": "7.49.3",
    "zod": "3.22.4",
    "lucide-react": "0.309.0",
    "react-markdown": "9.0.1",
    "date-fns": "3.2.0"
  }
}
```

---

## 💡 Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload
2. **Database GUI**: Use pgAdmin or DBeaver
3. **API Testing**: Use Bruno, Postman, or built-in Swagger UI
4. **Redis GUI**: RedisInsight
5. **Ollama Models**: Check available models at http://localhost:11434/api/tags

---

## 🎓 Learning Resources

- FastAPI: https://fastapi.tiangolo.com
- Next.js: https://nextjs.org/docs
- Ollama: https://ollama.ai/docs
- LangChain: https://python.langchain.com
- Docker Compose: https://docs.docker.com/compose
- PostgreSQL: https://www.postgresql.org/docs

---

## ⚡ Quick Commands Cheat Sheet

```bash
# Start everything
docker-compose up -d

# View all logs
docker-compose logs -f

# Restart backend only
docker-compose restart backend

# Enter backend shell
docker exec -it pulsarchat_backend bash

# Enter database
docker exec -it pulsarchat_db psql -U pulsarchat -d pulsarchat_db

# Pull new LLM model
docker exec -it pulsarchat_ollama ollama pull <model-name>

# Clean everything
docker-compose down -v

# Rebuild and start
docker-compose up -d --build
```

---

## 🎯 Success Criteria

✅ User can register and login  
✅ User can send messages and receive AI responses  
✅ All conversations are saved in database  
✅ User can view complete chat history  
✅ System runs with single `docker-compose up` command  
✅ Frontend is responsive and modern  
✅ Backend API is documented and testable  
✅ LLM responses are streamed in real-time  
✅ Authentication is secure (JWT + bcrypt)  
✅ Database is persistent across restarts  

---

## 🤝 Contributing Guidelines

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

---

**Built with ❤️ using modern web technologies**

For questions or issues, please open a GitHub issue or contact the maintainers.
