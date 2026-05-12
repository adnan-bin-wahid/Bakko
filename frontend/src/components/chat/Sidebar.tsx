"use client";

import { useAuthStore } from "@/store/authStore";
import { useChatStore } from "@/store/chatStore";
import { MessageSquare, Plus, Trash2, LogOut } from "lucide-react";
import { format } from "date-fns";

export default function Sidebar() {
  const { user, logout } = useAuthStore();
  const {
    conversations,
    currentConversationId,
    setCurrentConversation,
    createConversation,
    deleteConversation,
    clearMessages,
  } = useChatStore();

  const handleNewChat = async () => {
    await createConversation();
    clearMessages();
  };

  const handleSelectConversation = (id: number) => {
    setCurrentConversation(id);
  };

  const handleDeleteConversation = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this conversation?")) {
      await deleteConversation(id);
    }
  };

  return (
    <div className="w-64 bg-gray-800 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold text-white mb-4">PulsarChat</h1>
        <button
          onClick={handleNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Plus size={20} />
          New Chat
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto p-2">
        {conversations.map((conv) => (
          <div
            key={conv.id}
            onClick={() => handleSelectConversation(conv.id)}
            className={`group relative p-3 mb-2 rounded-lg cursor-pointer transition-colors ${
              currentConversationId === conv.id
                ? "bg-gray-700"
                : "hover:bg-gray-700/50"
            }`}
          >
            <div className="flex items-start gap-2">
              <MessageSquare
                size={18}
                className="text-gray-400 flex-shrink-0 mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{conv.title}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {format(new Date(conv.updated_at), "MMM d, yyyy")}
                </p>
              </div>
              <button
                onClick={(e) => handleDeleteConversation(e, conv.id)}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-opacity"
              >
                <Trash2 size={16} className="text-red-400" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* User Section */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {user?.full_name || user?.username}
            </p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            title="Logout"
          >
            <LogOut size={18} className="text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
