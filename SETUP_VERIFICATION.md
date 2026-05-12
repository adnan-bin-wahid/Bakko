# ✅ PulsarChat - Setup Verification Checklist

Use this checklist when setting up PulsarChat on a new device to ensure everything is configured correctly.

## 📋 Pre-Setup Verification

### System Requirements

- [ ] **Operating System**: Windows 10/11, macOS 10.15+, or Linux
- [ ] **RAM**: At least 8GB (16GB recommended)
- [ ] **Disk Space**: At least 10GB free
- [ ] **Internet**: Stable connection for downloading Docker images and AI model

### Docker Installation

```bash
# Verify Docker is installed
docker --version
```

- [ ] Docker version 20.x.x or higher installed

```bash
# Verify Docker Compose is installed
docker-compose --version
```

- [ ] Docker Compose version 2.x.x or higher installed

```bash
# Verify Docker is running
docker ps
```

- [ ] Command runs without errors (shows empty list is OK)

---

## 🚀 Setup Process

### Step 1: Get the Code

```bash
git clone <repository-url>
cd chatbot
```

- [ ] Repository cloned successfully
- [ ] Changed directory to `chatbot` folder
- [ ] Can see `docker-compose.yml` file

### Step 2: Run Setup Script

**Windows:**

```cmd
setup.bat
```

**Linux/Mac:**

```bash
chmod +x setup.sh
./setup.sh
```

- [ ] Setup script started without errors
- [ ] No "command not found" errors
- [ ] Script completed successfully

### Step 3: Verify Containers Started

```bash
docker-compose ps
```

**Check each service:**

- [ ] **pulsarchat_backend** - Status: Up, Port: 8000
- [ ] **pulsarchat_frontend** - Status: Up, Port: 3000
- [ ] **pulsarchat_db** - Status: Up, Port: 5432
- [ ] **pulsarchat_redis** - Status: Up, Port: 6379
- [ ] **pulsarchat_ollama** - Status: Up, Port: 11434

**All should show "healthy" after 1-2 minutes**

### Step 4: Verify AI Model Downloaded

```bash
docker exec -it pulsarchat_ollama ollama list
```

- [ ] Shows `llama3.2:3b` in the list
- [ ] Size is approximately 2.0 GB
- [ ] Has a "MODIFIED" timestamp

**If model is NOT in list:**

```bash
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b
```

---

## 🔍 Service Health Checks

### Backend API Health

```bash
curl http://localhost:8000/health
```

**Expected Response:**

```json
{
  "status": "healthy",
  "database": "connected",
  "service": "pulsarchat-api"
}
```

- [ ] Backend responds with 200 OK
- [ ] Status is "healthy"
- [ ] Database is "connected"

### Frontend Access

Open browser to: http://localhost:3000

- [ ] Page loads without errors
- [ ] See PulsarChat logo and login form
- [ ] No "Cannot GET /" or 404 errors
- [ ] CSS styling is applied correctly

### API Documentation

Open browser to: http://localhost:8000/docs

- [ ] Swagger UI loads successfully
- [ ] See list of API endpoints
- [ ] Can expand endpoints and see details

---

## 👤 Functional Testing

### Test 1: User Registration

1. Go to http://localhost:3000
2. Click "Sign up"
3. Register with:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `Test123456`
   - Full Name: `Test User`

- [ ] Registration form loads
- [ ] Can fill in all fields
- [ ] "Sign up" button works
- [ ] No error messages
- [ ] Redirected to login page after signup

### Test 2: User Login

1. On login page
2. Enter credentials:
   - Email: `test@example.com`
   - Password: `Test123456`
3. Click "Sign in"

- [ ] Login form accepts input
- [ ] "Sign in" button works
- [ ] No "invalid credentials" error
- [ ] Redirected to chat dashboard
- [ ] See conversation sidebar

### Test 3: Chat Functionality

1. Click "New Conversation" or start typing
2. Send message: `Hello! Tell me a joke.`
3. Wait for response

- [ ] Message input field works
- [ ] Can send message (Enter or Send button)
- [ ] Message appears in chat window
- [ ] "Typing..." indicator appears
- [ ] AI response streams in (word by word)
- [ ] Complete response appears within 30 seconds
- [ ] Response is relevant to the question

### Test 4: Persistence

1. While logged in, note conversation
2. Click "Logout"
3. Login again with same credentials

- [ ] Logout button works
- [ ] Redirected to login page
- [ ] Can login again
- [ ] Previous conversation visible in sidebar
- [ ] Can click conversation to view messages
- [ ] All messages preserved

---

## 🛠️ Troubleshooting Checklist

If something doesn't work, go through this:

### Containers Not Starting

```bash
# Check logs for errors
docker-compose logs

# Look for specific service
docker-compose logs backend
docker-compose logs frontend
```

- [ ] No "port already in use" errors
- [ ] No "connection refused" errors
- [ ] No "failed to connect to database" errors

**Common fixes:**

- Restart Docker Desktop
- Check ports 3000, 8000, 5432, 6379, 11434 are free
- Run `docker-compose down` then `docker-compose up -d`

### Frontend Not Loading

- [ ] Check `docker-compose logs frontend` for errors
- [ ] Verify port 3000 is not used by another app
- [ ] Try http://127.0.0.1:3000 instead
- [ ] Clear browser cache and reload

### Backend API Errors

```bash
# Check backend logs
docker-compose logs backend --tail 50

# Check database connection
docker-compose exec backend python -c "from app.database import engine; engine.connect()"
```

- [ ] Database connection successful
- [ ] No migration errors
- [ ] JWT secret key is set

### AI Not Responding

```bash
# Verify Ollama is running
docker-compose ps ollama

# Verify model is loaded
docker exec -it pulsarchat_ollama ollama list

# Check Ollama logs
docker-compose logs ollama
```

**If model not loaded:**

```bash
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b
docker-compose restart backend
```

- [ ] Ollama container is "Up"
- [ ] Model appears in `ollama list`
- [ ] Backend can connect to Ollama

### Permission Errors (Linux/Mac)

```bash
# Fix permissions
sudo chown -R $USER:$USER .

# Or run with sudo
sudo docker-compose up -d
```

---

## ✅ Final Verification

**If ALL checks pass, you have a working installation!**

### Quick Test Sequence

1. [ ] All 5 containers running
2. [ ] AI model downloaded
3. [ ] Can access frontend (http://localhost:3000)
4. [ ] Can access backend (http://localhost:8000/health)
5. [ ] Can register new user
6. [ ] Can login successfully
7. [ ] Can send message and get AI response
8. [ ] Can logout and login again
9. [ ] Previous messages still visible

**Result:**

- ✅ **All checks passed** = Ready to use!
- ❌ **Some checks failed** = See Troubleshooting section above

---

## 📚 Next Steps

Once verification is complete:

1. **Read Full Documentation**
   - [README.md](README.md) - Full documentation
   - [QUICKSTART.md](QUICKSTART.md) - Quick reference
   - [MANUAL_TESTING.md](MANUAL_TESTING.md) - Comprehensive testing guide

2. **Test All Features**
   - Follow [MANUAL_TESTING.md](MANUAL_TESTING.md) to test every feature
   - Verify all requirements from proposal are met

3. **Customize (Optional)**
   - Change SECRET_KEY in .env
   - Try different AI models
   - Customize frontend styling

4. **Share Your Feedback**
   - Report any issues found
   - Suggest improvements

---

## 🎯 Success Criteria

Your setup is successful when:

- ✅ All Docker containers are healthy
- ✅ Frontend loads without errors
- ✅ Backend API responds correctly
- ✅ Can register and login
- ✅ Can send messages and receive AI responses
- ✅ Chat history persists across sessions
- ✅ Multiple users can use the system independently

**Congratulations! PulsarChat is ready to use! 🎉**
