"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { useChatStore } from "@/store/chatStore";
import Sidebar from "@/components/chat/Sidebar";
import ChatInterface from "@/components/chat/ChatInterface";

export default function ChatPage() {
  const router = useRouter();
  const { isAuthenticated, checkAuth } = useAuthStore();
  const { loadConversations } = useChatStore();

  useEffect(() => {
    checkAuth();
    if (!isAuthenticated) {
      router.push("/login");
    } else {
      loadConversations();
    }
  }, [isAuthenticated, router, checkAuth, loadConversations]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-900">
      <Sidebar />
      <ChatInterface />
    </div>
  );
}
