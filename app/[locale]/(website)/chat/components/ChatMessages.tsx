"use client";

import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import type { ChatMessageItem } from "@/app/types/ui/chat-ui";

interface Props {
  activeChatId: string;
  messages: ChatMessageItem[];
  currentUserId: string;
  otherParticipantUserId?: string;
  isTyping?: boolean;
}

export default function ChatMessages({
  activeChatId,
  messages,
  currentUserId,
  otherParticipantUserId,
  isTyping,
}: Props) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prevChatIdRef = useRef<string | null>(null);
  const prevMessageCountRef = useRef<number>(0);
  const prevLastMessageIdRef = useRef<string | null>(null);
  const needsInitialScrollRef = useRef<boolean>(true);

  const lastMessage = messages[messages.length - 1];
  const lastMessageId = lastMessage?.id ?? null;

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const chatChanged = prevChatIdRef.current !== activeChatId;
    if (chatChanged) {
      prevChatIdRef.current = activeChatId;
      prevMessageCountRef.current = 0;
      prevLastMessageIdRef.current = null;
      needsInitialScrollRef.current = true;
    }

    if (messages.length === 0) {
      prevMessageCountRef.current = 0;
      prevLastMessageIdRef.current = null;
      return;
    }

    // Initial load for this chat: jump only the inner scroll container to the bottom
    if (needsInitialScrollRef.current) {
      container.scrollTop = container.scrollHeight;
      needsInitialScrollRef.current = false;
      prevMessageCountRef.current = messages.length;
      prevLastMessageIdRef.current = lastMessageId;
      return;
    }

    const hasNewAppendedMessage =
      messages.length > prevMessageCountRef.current &&
      lastMessageId !== prevLastMessageIdRef.current;

    prevMessageCountRef.current = messages.length;
    prevLastMessageIdRef.current = lastMessageId;

    if (!hasNewAppendedMessage) {
      return;
    }

    const isOwnNewMessage = Boolean(
      currentUserId &&
      lastMessage?.senderUserId &&
      lastMessage.senderUserId.trim().toLowerCase() ===
        currentUserId.trim().toLowerCase(),
    );

    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    const isNearBottom = distanceFromBottom < 180;

    if (isOwnNewMessage || isNearBottom) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [
    activeChatId,
    messages.length,
    lastMessageId,
    lastMessage?.senderUserId,
    currentUserId,
  ]);

  const normalizedCurrentUserId = currentUserId?.trim().toLowerCase() ?? "";
  const normalizedOtherParticipantId =
    otherParticipantUserId?.trim().toLowerCase() ?? "";

  return (
    <div
      ref={scrollContainerRef}
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-muted/50 px-4 py-5 sm:px-7"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-3">
        {messages.length === 0 ? (
          <div className="my-12 flex justify-center">
            <p className="rounded-full border border-border bg-card px-5 py-2 text-xs font-medium text-secondary-text shadow-xs">
              No messages yet. Say hello to start the conversation!
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const isSystem = message.messageType === 3 || !message.senderUserId;

            if (isSystem) {
              return (
                <div key={message.id} className="my-1 flex justify-center">
                  <span className="rounded-full bg-muted px-3.5 py-1 text-xs font-medium text-secondary-text">
                    {message.body}
                  </span>
                </div>
              );
            }

            const normalizedSenderId =
              message.senderUserId?.trim().toLowerCase() ?? "";

            const isMine = normalizedCurrentUserId
              ? normalizedSenderId === normalizedCurrentUserId
              : Boolean(
                  normalizedOtherParticipantId &&
                    normalizedSenderId &&
                    normalizedSenderId !== normalizedOtherParticipantId,
                );

            return (
              <MessageBubble
                key={message.id}
                message={message}
                isMine={isMine}
              />
            );
          })
        )}

        {isTyping && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-1 rounded-2xl rounded-es-xs border border-border bg-card px-4 py-2.5 shadow-xs">
              <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
