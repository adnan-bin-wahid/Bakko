import httpx
from typing import List, AsyncGenerator
from app.core.config import settings
from app.models.message import Message
from loguru import logger

class LLMService:
    def __init__(self):
        self.base_url = settings.OLLAMA_BASE_URL
        self.client = httpx.AsyncClient(timeout=120.0)
    
    def _build_context(self, messages: List[Message]) -> str:
        """Build conversation context from message history."""
        context = []
        for msg in messages[-10:]:  # Use last 10 messages for context
            if msg.role == "user":
                context.append(f"User: {msg.content}")
            elif msg.role == "assistant":
                context.append(f"Assistant: {msg.content}")
        
        return "\n".join(context)
    
    async def generate_response(self, prompt: str, history: List[Message], model: str) -> str:
        """Generate a complete response from the LLM."""
        
        # Build context from history
        context = self._build_context(history)
        
        # Prepare the full prompt
        if context:
            full_prompt = f"{context}\nUser: {prompt}\nAssistant:"
        else:
            full_prompt = f"User: {prompt}\nAssistant:"
        
        try:
            response = await self.client.post(
                f"{self.base_url}/api/generate",
                json={
                    "model": model,
                    "prompt": full_prompt,
                    "stream": False
                }
            )
            response.raise_for_status()
            data = response.json()
            return data.get("response", "")
        
        except Exception as e:
            logger.error(f"Error calling Ollama API: {e}")
            raise Exception("Failed to generate response from LLM")
    
    async def stream_response(
        self, 
        prompt: str, 
        history: List[Message], 
        model: str
    ) -> AsyncGenerator[str, None]:
        """Stream response chunks from the LLM."""
        
        # Build context from history
        context = self._build_context(history)
        
        # Prepare the full prompt
        if context:
            full_prompt = f"{context}\nUser: {prompt}\nAssistant:"
        else:
            full_prompt = f"User: {prompt}\nAssistant:"
        
        try:
            async with self.client.stream(
                "POST",
                f"{self.base_url}/api/generate",
                json={
                    "model": model,
                    "prompt": full_prompt,
                    "stream": True
                }
            ) as response:
                response.raise_for_status()
                async for line in response.aiter_lines():
                    if line.strip():
                        try:
                            import json
                            data = json.loads(line)
                            if "response" in data:
                                yield data["response"]
                        except json.JSONDecodeError:
                            continue
        
        except Exception as e:
            logger.error(f"Error streaming from Ollama API: {e}")
            raise Exception("Failed to stream response from LLM")
    
    async def close(self):
        """Close the HTTP client."""
        await self.client.aclose()
