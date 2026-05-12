@echo off
echo Starting PulsarChat Setup...
echo.

REM Check if Docker is running
docker info > nul 2>&1
if errorlevel 1 (
    echo Docker is not running. Please start Docker Desktop first.
    pause
    exit /b 1
)

echo Docker is running
echo.

REM Create .env file if it doesn't exist
if not exist .env (
    echo Creating .env file from example...
    copy .env.example .env
    echo Please update the SECRET_KEY in .env file before deploying to production
)

echo Starting Docker containers...
docker-compose up -d

echo.
echo Waiting for services to be healthy...
timeout /t 20 /nobreak > nul 2>&1

echo.
echo Pulling Ollama model (llama3.2:3b) - this may take a few minutes...
docker exec -it pulsarchat_ollama ollama pull llama3.2:3b

echo.
echo Setup complete!
echo.
echo Application URLs:
echo   Frontend: http://localhost:3000
echo   Backend API: http://localhost:8000
echo   API Docs: http://localhost:8000/docs
echo.
echo Useful commands:
echo   View logs: docker-compose logs -f
echo   Stop services: docker-compose down
echo   Restart: docker-compose restart
echo.
echo Happy chatting!
pause
