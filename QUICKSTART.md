# PulsarChat - Quick Start Guide

## Prerequisites

- Docker Desktop (Windows/Mac) or Docker Engine (Linux)
- At least 8GB RAM
- 10GB free disk space

## Quick Start (Windows)

1. Open Command Prompt or PowerShell in the project directory
2. Run the setup script:
   ```cmd
   setup.bat
   ```

## Quick Start (Linux/Mac)

1. Open Terminal in the project directory
2. Make the setup script executable and run it:
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

## Manual Setup

If the automated setup doesn't work, follow these steps:

### 1. Start the services

```bash
docker-compose up -d
```

### 2. Wait for services to be ready (about 30 seconds)

Check status:

```bash
docker-compose ps
```

### 3. Download the AI model

```bash
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b
```

### 4. Access the application

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

## First Time Usage

1. Open http://localhost:3000
2. Click "Sign up" to create a new account
3. Fill in your details:
   - Username (min 3 characters)
   - Email
   - Password (min 6 characters)
   - Full Name (optional)
4. After registration, log in with your email and password
5. Start chatting with the AI!

## Common Commands

### View logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Restart services

```bash
# All services
docker-compose restart

# Specific service
docker-compose restart backend
```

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
