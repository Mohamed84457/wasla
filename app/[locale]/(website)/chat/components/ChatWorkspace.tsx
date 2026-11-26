"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Search, MessageSquare } from "lucide-react";

import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import MessageComposer from "./MessageComposer";
import ChatEmptyState from "./ChatEmptyState";

import { ChatListItem, ChatMessageItem } from "@/app/types/ui/chat-ui";

interface Props {
  chats: ChatListItem[];
  messages: ChatMessageItem[];
  activeChatId?: string | null;
  currentUserId: string;
  isTyping?: boolean;
  isSending?: boolean;
  onSelectChat: (id: string) => void;
  onSendMessage: (body: string, images?: File[]) => void;
  onTyping?: () => void;
  onBack?: () => void;
}

export default function ChatWorkspace({
  chats,
  messages,
  activeChatId,
  currentUserId,
  isTyping,
  isSending,
  onSelectChat,
  onSendMessage,
  onTyping,
  onBack,
}: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const totalUnread = useMemo(
    () => chats.reduce((sum, c) => sum + (c.unreadCount > 0 ? 1 : 0), 0),
    [chats],
  );

  const filteredChats = useMemo(() => {
    return chats?.filter((chat) => {
      const matchesSearch = chat.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" || (filter === "unread" && chat.unreadCount > 0);

      return matchesSearch && matchesFilter;
    });
  }, [chats, search, filter]);

  const activeChat = chats.find((chat) => chat.conversationId === activeChatId);
  const isMobileChatOpen = Boolean(activeChat);

  const searchParams = useSearchParams();

  // open chat by notifiaction
  const handleOpenChatByNotification = () => {
    const chatId = searchParams.get("chatId") ?? "";
    if (chatId) {
      onSelectChat(chatId);
    }
  };
  useEffect(() => {
    handleOpenChatByNotification();
  }, [searchParams]);
  return (
    <div className="flex h-full min-h-0 overflow-hidden rounded-2xl border border-border bg-card shadow-lg shadow-border/50">
      {/* Conversations sidebar */}
      <aside
        className={`
          min-h-0 w-full shrink-0 flex-col border-e border-border bg-card
          md:flex md:w-[330px] lg:w-[360px]
          ${isMobileChatOpen ? "hidden" : "flex"}
        `}
      >
        <div className="border-b border-border p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-primary-color">
                <MessageSquare size={19} />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-primary-text">
                Messages
              </h1>
            </div>

            {totalUnread > 0 && (
              <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-primary-color">
                {totalUnread} unread
              </span>
            )}
          </div>

          {/* Search */}
          <div className="flex items-center gap-2.5 rounded-xl border border-input bg-muted/60 px-3.5 py-2.5 transition focus-within:border-primary-color focus-within:bg-surface">
            <Search size={17} className="shrink-0 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              className="w-full bg-transparent text-sm text-primary-text outline-none placeholder:text-muted-foreground"
            />
          </div>

          {/* Filters */}
          <div className="mt-3.5 flex gap-2">
            {[
              { id: "all", label: "All" },
              { id: "unread", label: "Unread" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id as typeof filter)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  filter === item.id
                    ? "bg-primary-color text-primary-foreground shadow-sm shadow-primary-color/20"
                    : "bg-muted text-secondary-text hover:bg-muted/80"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chat list */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain divide-y divide-border">
          {filteredChats.map((chat) => {
            const hasValidAvatar = Boolean(
              chat.avatar &&
              (chat.avatar.startsWith("http") || chat.avatar.startsWith("/")),
            );
            const isActive = activeChatId === chat.conversationId;

            return (
              <button
                key={chat.conversationId}
                type="button"
                onClick={() => {
                  console.log("chat id", chat.conversationId);
                  onSelectChat(chat.conversationId);
                }}
                className={`relative flex w-full items-center gap-3.5 px-4 py-3.5 text-start transition hover:bg-muted/60 ${
                  isActive
                    ? "bg-accent/80 before:absolute before:inset-y-2 before:start-0 before:w-1 before:rounded-e-full before:bg-primary-color"
                    : ""
                }`}
              >
                <div className="relative shrink-0">
                  {hasValidAvatar ? (
                    <img
                      src={chat.avatar}
                      alt={chat.name}
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-card"
                    />
                  ) : (
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full font-semibold ring-2 ring-card ${
                        isActive
                          ? "bg-primary-color text-primary-foreground"
                          : "bg-accent text-primary-color"
                      }`}
                    >
                      {chat.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                  )}

                  {chat.isOnline && (
                    <span className="absolute bottom-0 end-0 h-3.5 w-3.5 rounded-full border-2 border-card bg-success-color" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-semibold text-primary-text">
                      {chat.name}
                    </h3>

                    <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
                      {chat.lastMessageAt
                        ? new Date(chat.lastMessageAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : ""}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center justify-between gap-2">
                    <p
                      className={`truncate text-xs ${
                        chat.unreadCount > 0
                          ? "font-medium text-primary-text"
                          : "text-secondary-text"
                      }`}
                    >
                      {chat.lastMessage || "Start a conversation"}
                    </p>

                    {chat.unreadCount > 0 && (
                      <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-primary-color px-1.5 text-[11px] font-semibold text-primary-foreground">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}

          {filteredChats.length === 0 && (
            <div className="flex flex-col items-center justify-center p-8 text-center">
              <p className="text-sm font-medium text-secondary-text">
                No conversations found
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Try clearing your search or filter.
              </p>
            </div>
          )}
        </div>
      </aside>

      {/* Active conversation */}
      <main
        className={`min-h-0 min-w-0 flex-1 flex-col bg-muted/50 ${
          isMobileChatOpen ? "flex" : "hidden md:flex"
        }`}
      >
        {activeChat ? (
          <>
            <ChatHeader chat={activeChat} isTyping={isTyping} onBack={onBack} />

            <ChatMessages
              activeChatId={activeChat.conversationId}
              messages={messages}
              currentUserId={currentUserId}
              otherParticipantUserId={activeChat.otherParticipantUserId}
              isTyping={isTyping}
            />

            <MessageComposer
              onSend={onSendMessage}
              onTyping={onTyping}
              isSending={isSending}
            />
          </>
        ) : (
          <ChatEmptyState />
        )}
      </main>
    </div>
  );
}
