# PulsarChat - Quick Start Guide

## 🚀 For Fresh Installation on New Device

### Prerequisites Check

Before starting, ensure you have:

**1. Docker Installed:**

```bash
# Check Docker
docker --version
# Should show: Docker version 20.x.x or higher

# Check Docker Compose
docker-compose --version
# Should show: Docker Compose version 2.x.x or higher
```

If not installed:

- **Windows/Mac**: Download [Docker Desktop](https://www.docker.com/products/docker-desktop)
- **Linux**: `sudo apt install docker.io docker-compose` (Ubuntu/Debian)

**2. System Requirements:**

- 8GB RAM minimum (16GB recommended)
- 10GB free disk space
- Internet connection

**3. Verify Docker is Running:**

```bash
docker ps
# Should not show error
```

---

## Quick Start (Automated Setup)

### Windows

1. **Clone/Download the project**

   ```cmd
   git clone <repository-url>
   cd chatbot
   ```

2. **Run setup script**
   ```cmd
   setup.bat
   ```

### Linux/Mac

1. **Clone/Download the project**

   ```bash
   git clone <repository-url>
   cd chatbot
   ```

2. **Run setup script**
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

The setup script will:

- Start all Docker containers
- Wait for services to be ready
- Download the AI model (llama3.2:3b - ~2GB)
- Display access URLs

---

## Manual Setup (If Automated Fails)

### Step 1: Start Services

```bash
docker-compose up -d
```

**Wait 30-60 seconds** for services to initialize.

### Step 2: Verify Services are Running

```bash
docker-compose ps
```

**Expected Output:** All 5 services should show "Up" status:

- pulsarchat_backend (Port 8000)
- pulsarchat_frontend (Port 3000)
- pulsarchat_db (Port 5432)
- pulsarchat_redis (Port 6379)
- pulsarchat_ollama (Port 11434)

### Step 3: Download AI Model

**Important:** This step downloads ~2GB and is required for chat to work!

```bash
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b
```

**This takes 5-10 minutes depending on internet speed.**

**Verify model is loaded:**

```bash
docker exec -it pulsarchat_ollama ollama list
```

Should show:

```
NAME            ID              SIZE      MODIFIED
llama3.2:3b     a80c4f17acd5    2.0 GB    X minutes ago
```

### Step 4: Access Application

### Step 4: Access Application

Open your browser to:

- **Frontend (Main App)**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

---

## 👤 First Time Usage

### Create Your Account

1. Open http://localhost:3000
2. Click "Sign up" link
3. Fill in registration form:
   - **Username**: min 3 characters (e.g., "john_doe")
   - **Email**: valid email format (e.g., "john@example.com")
   - **Password**: min 6 characters (e.g., "SecurePass123")
   - **Full Name**: optional (e.g., "John Doe")
4. Click "Sign up" button
5. **You will be redirected to login page**

### Login & Start Chatting

1. Enter your email and password
2. Click "Sign in"
3. You'll see the chat dashboard
4. Click "New Conversation" or start typing
5. Ask any question! Example: "What is artificial intelligence?"
6. AI will respond in real-time (streaming)

### Features to Try

- ✅ Create multiple conversations
- ✅ Continue previous conversations
- ✅ Logout and login to see history persists
- ✅ Ask follow-up questions for context-aware responses

---Services

```bash
# Stop all containers
docker-compose down

# Stop and remove all data (database, conversations, etc.)
docker-compose down -v
```

---

## ⚠️ Troubleshooting

### Services Won't Start

```bash
# Check if Docker is running
docker ps

# If error, restart Docker Desktop

# Check for port conflicts
# Windows: netstat -ano | findstr :3000
# Linux/Mac: lsof -i :3000
```

### Can't Access Frontend

1. Check container status: `docker-compose ps`
2. All should show "Up"
3. Try http://127.0.0.1:3000 instead
4. Check logs: `docker-compose logs frontend`

### AI Not Responding

**Most common issue: Model not downloaded!**

```bash
# Check if model is loaded
docker exec -it pulsarchat_ollama ollama list

# If empty, pull the model
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b

# Restart backend
docker-compose restart backend
```

### Login/Registration Fails

```bash
# Check backend logs
docker-compose logs backend

# Check database connection
docker-compose ps postgres

# Restart services
docker-compose restart backend postgres
```

### Complete Reset (Nuclear Option)

```bash
# Stop everything
docker-compose down -v

# Remove all Docker data for this project
docker system prune -f

# Start fresh
docker-compose up -d

# Re-download model
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b
```

---

## 📚 Next Steps

- **Full Testing**: See [MANUAL_TESTING.md](MANUAL_TESTING.md)
- **Documentation**: See [README.md](README.md)
- **Architecture**: See [ARCHITECTURE.md](ARCHITECTURE.md)

---

## 🎯 Quick Verification Checklist

Use this to verify everything is working:

- [ ] Docker is installed and running
- [ ] All 5 containers show "Up" status
- [ ] Ollama model is downloaded (check with `ollama list`)
- [ ] Can access http://localhost:3000
- [ ] Can create an account
- [ ] Can login successfully
- [ ] Can send a message and get AI response
- [ ] Can logout and login to see history

**If all checked ✅ - You're ready to go!**

# Specific service

docker-compose logs -f backend
docker-compose logs -f frontend

````

### Restart services

```bash
# All services
docker-compose restart

# Specific service
docker-compose restart backend
````

### Stop services

```bash
docker-compose down
```

### Clean everything (including data)

```bash
docker-compose down -v
```

### Rebuild after code changes

```bash
docker-compose up -d --build
```

## Troubleshooting

### Port already in use

If you see port conflict errors, you can change the ports in `docker-compose.yml`:

- Frontend: Change `3000:3000` to `3001:3000`
- Backend: Change `8000:8000` to `8001:8000`

### Ollama model not loading

Try pulling the model again:

```bash
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b
```

### Database connection errors

Restart the services:

```bash
docker-compose restart backend
```

### Frontend can't connect to backend

Make sure the NEXT_PUBLIC_API_URL in `.env` matches your backend URL.

## Alternative AI Models

You can use different models by pulling them:

```bash
# Faster, smaller model
docker exec -it pulsarchat_ollama ollama pull phi3:mini

# Better quality, larger model
docker exec -it pulsarchat_ollama ollama pull mistral:7b
```

Then update the `DEFAULT_MODEL` in `.env` file.

## Development Mode

For development with hot reload:

1. Stop the containers:

   ```bash
   docker-compose down
   ```

2. Start in development mode:
   ```bash
   docker-compose up
   ```

Your code changes will automatically reload.

## Production Deployment

For production:

1. Update `.env`:
   - Change SECRET_KEY to a secure random string
   - Update DATABASE_URL with production credentials
   - Set NODE_ENV=production

2. Use production docker-compose:
   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
   ```

## Need Help?

- Check the logs: `docker-compose logs -f`
- Restart services: `docker-compose restart`
- Read the full README.md
- Check API docs: http://localhost:8000/docs

Enjoy using PulsarChat! 🚀
