"use client";

import { ArrowLeft } from "lucide-react";

import type { ChatListItem } from "@/app/types/ui/chat-ui";

interface Props {
  chat: ChatListItem;
  isTyping?: boolean;
  onBack?: () => void;
}

export default function ChatHeader({ chat, isTyping, onBack }: Props) {
  const hasValidAvatar = Boolean(
    chat.avatar &&
      (chat.avatar.startsWith("http") || chat.avatar.startsWith("/")),
  );

  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-border bg-card/95 px-4 backdrop-blur-sm md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl p-2 text-secondary-text transition hover:bg-muted md:hidden"
          aria-label="Back to chats"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="relative shrink-0">
          {hasValidAvatar ? (
            <img
              src={chat.avatar}
              alt={chat.name}
              className="h-11 w-11 rounded-full object-cover ring-2 ring-border"
            />
          ) : (
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent font-semibold text-primary-color ring-2 ring-border">
              {chat.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
          )}

          {chat.isOnline && (
            <span className="absolute bottom-0 end-0 h-3 w-3 rounded-full border-2 border-card bg-success-color" />
          )}
        </div>

        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-primary-text sm:text-base">
            {chat.name}
          </h2>
          <p className="text-xs text-secondary-text">
            {isTyping ? (
              <span className="font-medium text-primary-color">Typing...</span>
            ) : chat.isOnline ? (
              <span className="font-medium text-success-color">Online</span>
            ) : (
              <span>Offline</span>
            )}
          </p>
        </div>
      </div>

      <span
        className={`hidden items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium sm:inline-flex ${
          chat.isOnline
            ? "bg-secondary text-secondary-foreground"
            : "bg-muted text-secondary-text"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            chat.isOnline ? "bg-success-color" : "bg-muted-foreground"
          }`}
        />
        {chat.isOnline ? "Active now" : "Away"}
      </span>
    </header>
  );
}
