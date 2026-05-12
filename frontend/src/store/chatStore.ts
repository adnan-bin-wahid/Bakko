import { create } from "zustand";
import { apiClient } from "@/lib/api";
import { extractErrorMessage } from "@/lib/errorHandler";

interface Message {
  id?: number;
  role: "user" | "assistant" | "system";
  content: string;
  created_at?: string;
  isStreaming?: boolean;
}

interface Conversation {
  id: number;
  title: string;
  created_at: string;
  updated_at: string;
  message_count?: number;
}

interface ChatState {
  conversations: Conversation[];
  currentConversationId: number | null;
  messages: Message[];
  isLoading: boolean;
  isStreaming: boolean;
  error: string | null;

  loadConversations: () => Promise<void>;
  loadMessages: (conversationId: number) => Promise<void>;
  sendMessage: (content: string, conversationId?: number) => Promise<void>;
  streamMessage: (content: string, conversationId?: number) => Promise<void>;
  createConversation: (title?: string) => Promise<void>;
  deleteConversation: (conversationId: number) => Promise<void>;
  setCurrentConversation: (conversationId: number | null) => void;
  addMessage: (message: Message) => void;
  updateLastMessage: (content: string) => void;
  clearMessages: () => void;
  reset: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  conversations: [],
  currentConversationId: null,
  messages: [],
  isLoading: false,
  isStreaming: false,
  error: null,

  loadConversations: async () => {
    set({ isLoading: true, error: null });
    try {
      const conversations = await apiClient.getConversations();
      set({ conversations, isLoading: false });
    } catch (error: any) {
      set({
        error: extractErrorMessage(error, "Failed to load conversations"),
        isLoading: false,
      });
    }
  },

  loadMessages: async (conversationId: number) => {
    set({ isLoading: true, error: null });
    try {
      const messages = await apiClient.getConversationMessages(conversationId);
      set({
        messages,
        currentConversationId: conversationId,
        isLoading: false,
      });
    } catch (error: any) {
      set({
        error: extractErrorMessage(error, "Failed to load messages"),
        isLoading: false,
      });
    }
  },

  sendMessage: async (content: string, conversationId?: number) => {
    const userMessage: Message = { role: "user", content };
    set({ isLoading: true, error: null });

    // Add user message optimistically
    set((state) => ({ messages: [...state.messages, userMessage] }));

    try {
      const response = await apiClient.sendMessage(content, conversationId);

      // Add assistant response
      set((state) => ({
        messages: [...state.messages, response.message],
        currentConversationId: response.conversation_id,
        isLoading: false,
      }));

      // Reload conversations to update message count
      get().loadConversations();
    } catch (error: any) {
      set({
        error: extractErrorMessage(error, "Failed to send message"),
        isLoading: false,
      });
      // Remove optimistically added message on error
      set((state) => ({
        messages: state.messages.slice(0, -1),
      }));
    }
  },

  streamMessage: async (content: string, conversationId?: number) => {
    const userMessage: Message = { role: "user", content };
    set({ isStreaming: true, error: null });

    // Add user message
    set((state) => ({ messages: [...state.messages, userMessage] }));

    try {
      const token = localStorage.getItem("access_token");
      const response = await fetch(apiClient.getStreamUrl(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: content,
          conversation_id: conversationId,
        }),
      });

      if (!response.ok) {
        throw new Error("Streaming failed");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = "";
      let newConversationId = conversationId;

      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));

              if (data.conversation_id) {
                newConversationId = data.conversation_id;
                set({ currentConversationId: newConversationId });
              }

              if (data.chunk) {
                assistantMessage += data.chunk;
                set((state) => {
                  const messages = [...state.messages];
                  const lastMsg = messages[messages.length - 1];

                  if (lastMsg?.role === "assistant" && lastMsg.isStreaming) {
                    lastMsg.content = assistantMessage;
                  } else {
                    messages.push({
                      role: "assistant",
                      content: assistantMessage,
                      isStreaming: true,
                    });
                  }

                  return { messages };
                });
              }

              if (data.done) {
                set((state) => {
                  const messages = [...state.messages];
                  const lastMsg = messages[messages.length - 1];
                  if (lastMsg) {
                    lastMsg.isStreaming = false;
                  }
                  return { messages, isStreaming: false };
                });
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }

      // Reload conversations
      get().loadConversations();
    } catch (error: any) {
      set({
        error: extractErrorMessage(error, "Failed to stream message"),
        isStreaming: false,
      });
      // Remove user message on error
      set((state) => ({
        messages: state.messages.slice(0, -1),
      }));
    }
  },

  createConversation: async (title?: string) => {
    try {
      const conversation = await apiClient.createConversation(title);
      set((state) => ({
        conversations: [conversation, ...state.conversations],
        currentConversationId: conversation.id,
        messages: [],
      }));
    } catch (error: any) {
      set({
        error: extractErrorMessage(error, "Failed to create conversation"),
      });
    }
  },

  deleteConversation: async (conversationId: number) => {
    try {
      await apiClient.deleteConversation(conversationId);
      set((state) => ({
        conversations: state.conversations.filter(
          (c) => c.id !== conversationId,
        ),
        currentConversationId:
          state.currentConversationId === conversationId
            ? null
            : state.currentConversationId,
        messages:
          state.currentConversationId === conversationId ? [] : state.messages,
      }));
    } catch (error: any) {
      set({
        error: extractErrorMessage(error, "Failed to delete conversation"),
      });
    }
  },

  setCurrentConversation: (conversationId: number | null) => {
    set({ currentConversationId: conversationId });
    if (conversationId) {
      get().loadMessages(conversationId);
    } else {
      set({ messages: [] });
    }
  },

  addMessage: (message: Message) => {
    set((state) => ({ messages: [...state.messages, message] }));
  },

  updateLastMessage: (content: string) => {
    set((state) => {
      const messages = [...state.messages];
      if (messages.length > 0) {
        messages[messages.length - 1].content = content;
      }
      return { messages };
    });
  },

  clearMessages: () => {
    set({ messages: [], currentConversationId: null });
  },

  reset: () => {
    set({
      conversations: [],
      currentConversationId: null,
      messages: [],
      isLoading: false,
      isStreaming: false,
      error: null,
    });
  },
}));
