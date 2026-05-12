# PulsarChat - Project Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Browser                             │
│                     (http://localhost:3000)                      │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP/HTTPS
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Next.js Frontend                            │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Pages: Login, Register, Chat                            │  │
│  │  Components: Sidebar, ChatInterface, MessageBubble       │  │
│  │  State: Zustand (Auth & Chat stores)                     │  │
│  │  Styling: Tailwind CSS                                   │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ REST API / SSE
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                       FastAPI Backend                            │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Routes: /auth, /chat, /history, /users                 │  │
│  │  Services: LLM Service, Auth Service                     │  │
│  │  Models: User, Conversation, Message (SQLAlchemy)       │  │
│  │  Security: JWT, bcrypt, CORS                             │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────┬────────────────────┬────────────────────┬────────────────┘
      │                    │                    │
      │                    │                    │
      ▼                    ▼                    ▼
┌─────────────┐  ┌──────────────────┐  ┌──────────────────┐
│  PostgreSQL │  │      Redis       │  │  Ollama LLM      │
│             │  │                  │  │                  │
│  • Users    │  │  • Sessions      │  │  • Llama 3.2     │
│  • Convos   │  │  • Cache         │  │  • Phi-3         │
│  • Messages │  │  • Rate Limit    │  │  • Mistral       │
└─────────────┘  └──────────────────┘  └──────────────────┘
```

## Data Flow

### 1. User Registration/Login Flow

```
User Input → Frontend Validation → API Request → Backend Validation
   → Password Hash (bcrypt) → Save to PostgreSQL → JWT Token Generation
   → Return Token → Store in localStorage → Redirect to Chat
```

### 2. Chat Message Flow (Streaming)

```
User Types Message → Send to Backend → Save User Message to DB
   → Forward to Ollama LLM → Stream Response (SSE)
   → Update Frontend in Real-time → Save Assistant Message to DB
   → Update Conversation List
```

### 3. Chat History Flow

```
User Selects Conversation → Load from PostgreSQL
   → Display Messages → Render with Markdown Support
   → Allow Search/Export/Delete
```

## Technology Stack Summary

### Frontend

- **Framework**: Next.js 14 (React 18, TypeScript)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Markdown**: react-markdown
- **Icons**: Lucide React
- **Date Formatting**: date-fns

### Backend

- **Framework**: FastAPI (Python 3.11)
- **ORM**: SQLAlchemy 2.0
- **Migrations**: Alembic
- **Authentication**: JWT (python-jose)
- **Password Hashing**: passlib with bcrypt
- **Validation**: Pydantic V2
- **HTTP Client**: httpx (for Ollama)
- **Logging**: loguru

### Infrastructure

- **Database**: PostgreSQL 16
- **Cache**: Redis 7
- **LLM**: Ollama (llama3.2:3b)
- **Containerization**: Docker + Docker Compose
- **Reverse Proxy**: Nginx (optional, for production)

## Security Features

1. **Authentication**
   - JWT tokens with expiration (15 min access, 7 days refresh)
   - Password hashing with bcrypt (12 rounds)
   - HTTP-only token storage recommendation

2. **Authorization**
   - Protected routes with JWT middleware
   - User-specific conversation access
   - Role-based access control ready (is_superuser field)

3. **Input Validation**
   - Pydantic schemas on backend
   - React Hook Form validation on frontend
   - SQL injection protection via ORM

4. **API Security**
   - CORS configuration
   - Rate limiting (Redis-based, ready to implement)
   - Request timeout limits

## Database Schema

### users

- id (PK)
- username (unique)
- email (unique)
- hashed_password
- full_name
- is_active
- is_superuser
- created_at
- updated_at

### conversations

- id (PK)
- user_id (FK → users.id)
- title
- created_at
- updated_at
- is_archived

### messages

- id (PK)
- conversation_id (FK → conversations.id)
- role (user/assistant/system)
- content
- tokens_used
- model_name
- created_at
- metadata (JSON)

## API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/auth/logout` - Logout user

### Chat

- `POST /api/v1/chat/message` - Send message (sync)
- `POST /api/v1/chat/stream` - Send message (streaming)
- `GET /api/v1/chat/conversations` - List conversations
- `POST /api/v1/chat/conversations` - Create conversation
- `DELETE /api/v1/chat/conversations/{id}` - Delete conversation

### History

- `GET /api/v1/history/conversations/{id}/messages` - Get messages
- `GET /api/v1/history/search` - Search messages
- `DELETE /api/v1/history/messages/{id}` - Delete message
- `GET /api/v1/history/export/{id}` - Export conversation

### Users

- `GET /api/v1/users/profile` - Get profile
- `PUT /api/v1/users/profile` - Update profile
- `PUT /api/v1/users/password` - Change password

## Performance Optimizations

1. **Database**
   - Indexes on frequently queried columns
   - Connection pooling (SQLAlchemy)
   - Lazy loading of relationships

2. **Caching**
   - Redis for session storage
   - Future: Cache frequent queries
   - Future: Rate limiting per user

3. **Frontend**
   - Optimistic UI updates
   - Message pagination
   - Lazy loading of conversations
   - Code splitting (Next.js automatic)

4. **LLM Integration**
   - Streaming responses for better UX
   - Context window management (last 10 messages)
   - Model selection based on requirements

## Deployment Options

### Development (Current)

```bash
docker-compose up -d
```

### Production

1. **Cloud VM** (AWS EC2, DigitalOcean, etc.)
   - Docker Compose with production overrides
   - Nginx reverse proxy
   - SSL/TLS certificates (Let's Encrypt)

2. **Kubernetes**
   - Helm charts
   - Horizontal pod autoscaling
   - Persistent volumes for database

3. **Managed Services**
   - AWS: ECS + RDS + ElastiCache
   - Google Cloud: Cloud Run + Cloud SQL
   - Azure: Container Instances + PostgreSQL

## Monitoring & Logging

### Current

- Application logs (loguru)
- Docker logs (docker-compose logs)
- Health check endpoints

### Future Enhancements

- Prometheus metrics
- Grafana dashboards
- Sentry error tracking
- ELK stack for log aggregation

## Scalability Considerations

1. **Horizontal Scaling**
   - Stateless backend (ready for multiple instances)
   - Session storage in Redis (not in-memory)
   - Load balancer (Nginx/HAProxy)

2. **Database Scaling**
   - Read replicas for PostgreSQL
   - Connection pooling optimization
   - Query optimization with indexes

3. **Caching Strategy**
   - Redis for frequently accessed data
   - CDN for static assets
   - API response caching

4. **LLM Scaling**
   - Multiple Ollama instances
   - Load balancing across LLM servers
   - Queue system for high traffic (Celery + Redis)

## Future Enhancements

- [ ] WebSocket support for real-time updates
- [ ] Voice input/output
- [ ] File upload and analysis
- [ ] Multi-language support (i18n)
- [ ] Conversation sharing
- [ ] Admin dashboard
- [ ] Usage analytics
- [ ] Model fine-tuning
- [ ] Mobile app (React Native)
- [ ] Plugin system

---

**Built with modern best practices and ready for production deployment** 🚀
