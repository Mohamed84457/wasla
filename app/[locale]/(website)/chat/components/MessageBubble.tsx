"use client";

import { Check, CheckCheck } from "lucide-react";
import type { ChatMessageItem } from "@/app/types/ui/chat-ui";

interface Props {
  message: ChatMessageItem;
  isMine: boolean;
}

export default function MessageBubble({ message, isMine }: Props) {
  const NEXT_PUBLIC_API_URL=process.env.NEXT_PUBLIC_API_URL
  return (
    <div className={`flex w-full ${isMine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 sm:max-w-[68%] transition-colors ${
          isMine
            ? "rounded-ee-xs bg-gradient-to-br from-secondary-color to-secondary-hover text-primary-foreground shadow-sm shadow-secondary-color/20"
            : "rounded-es-xs border border-border bg-card text-card-foreground shadow-sm shadow-border/50"
        }`}
      >
        {message.isRemoved ? (
          <p
            className={`text-xs italic ${
              isMine ? "text-primary-foreground/80" : "text-muted-foreground"
            }`}
          >
            This message was removed
          </p>
        ) : (
          message.body && (
            <p className="whitespace-pre-wrap break-words text-[14px] leading-relaxed">
              {message.body}
            </p>
          )
        )}

        {!message.isRemoved &&
          message.attachments &&
          message.attachments.length > 0 && (
            <div className="mt-2 flex flex-col gap-2">
              {message.attachments.map((attachment) => (
                <a
                  key={attachment.id}
                  href={`${NEXT_PUBLIC_API_URL}${attachment.imageUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-xl"
                >
                  <img
                    src={`${NEXT_PUBLIC_API_URL}${attachment.imageUrl}`}
                    alt={attachment.fileName || "Message attachment"}
                    className="max-h-64 w-full rounded-xl object-cover transition hover:opacity-95"
                  />
                </a>
              ))}
            </div>
          )}

        <div className="mt-1 flex items-center justify-end gap-1.5 select-none">
          <span
            className={`text-[10px] font-medium ${
              isMine ? "text-primary-foreground/90" : "text-muted-foreground"
            }`}
          >
            {message.sentAt
              ? new Date(message.sentAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : ""}
          </span>

          {isMine && (
            <span>
              {message.status === "read" ? (
                <CheckCheck size={14} className="text-primary-foreground" />
              ) : message.status === "delivered" ? (
                <CheckCheck size={14} className="text-primary-foreground/80" />
              ) : (
                <Check size={14} className="text-primary-foreground/80" />
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
