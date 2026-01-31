"use client";

import { useChat } from "ai/react";
import { useState } from "react";
import { IconMessageChatbot, IconX, IconSend } from "@tabler/icons-react";

export function ProjectChat({ project }: { project: any }) {
  const [isOpen, setIsOpen] = useState(false);
  
  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: "/api/chat",
    body: {
      systemContext: `Project: ${project.name}. Description: ${project.description}. Tasks: ${project.tasks?.map((t:any) => t.content).join(", ")}`,
    },
  });

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="mt-4 text-xs flex items-center gap-1 text-blue-400 hover:text-blue-300 font-medium transition-colors"
      >
        <IconMessageChatbot size={14} />
        Chat with Project
      </button>
    );
  }

  return (
    // 1. Added bg-zinc-950 to ensure the background is SOLID and not transparent
    <div className="fixed bottom-4 right-4 w-96 h-[500px] bg-zinc-950 border border-zinc-800 shadow-2xl rounded-xl flex flex-col z-50 overflow-hidden">
      
      {/* Header */}
      <div className="p-3 border-b border-zinc-800 flex items-center justify-between bg-zinc-900">
        <span className="font-semibold text-sm text-white">Chat: {project.name}</span>
        <button 
          onClick={() => setIsOpen(false)} 
          className="text-zinc-400 hover:text-white transition-colors"
        >
          <IconX size={16} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-950">
        {messages.length === 0 && (
          <div className="text-center text-xs text-zinc-500 mt-10">
            Ask me anything about this project!
          </div>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 text-sm shadow-sm ${
                m.role === "user"
                  ? "bg-blue-600 text-white"   // User: Blue bubble
                  : "bg-zinc-800 text-zinc-100 border border-zinc-700" // AI: Dark Grey bubble
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-3 border-t border-zinc-800 bg-zinc-900 flex gap-2">
        <input
          value={input}
          onChange={handleInputChange}
          placeholder="Ask a question..."
          className="flex-1 text-sm bg-transparent outline-none text-white placeholder:text-zinc-500"
        />
        <button 
          type="submit" 
          className="p-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors"
        >
          <IconSend size={14} />
        </button>
      </form>
    </div>
  );
}