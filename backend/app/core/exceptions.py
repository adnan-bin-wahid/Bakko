# PulsarChat Core Exceptions

class PulsarChatException(Exception):
    """Base exception for PulsarChat"""
    pass

class UserNotFoundException(PulsarChatException):
    """Raised when user is not found"""
    pass

class ConversationNotFoundException(PulsarChatException):
    """Raised when conversation is not found"""
    pass

class LLMServiceException(PulsarChatException):
    """Raised when LLM service fails"""
    pass

class AuthenticationException(PulsarChatException):
    """Raised when authentication fails"""
    pass
