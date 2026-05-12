from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class MessageBase(BaseModel):
    content: str
    role: str

class MessageCreate(BaseModel):
    content: str
    conversation_id: Optional[int] = None

class MessageResponse(MessageBase):
    id: int
    conversation_id: int
    tokens_used: Optional[int] = None
    model_name: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True

class ConversationBase(BaseModel):
    title: str

class ConversationCreate(BaseModel):
    title: Optional[str] = "New Conversation"

class ConversationResponse(ConversationBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime
    is_archived: bool
    message_count: Optional[int] = 0
    
    class Config:
        from_attributes = True

class ConversationWithMessages(ConversationResponse):
    messages: List[MessageResponse] = []

class ChatRequest(BaseModel):
    message: str
    conversation_id: Optional[int] = None
    model: Optional[str] = None

class ChatResponse(BaseModel):
    message: MessageResponse
    conversation_id: int
