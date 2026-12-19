"use client";

import { getChat, newMessageChat } from "@/app/features/ai/aithunks";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import showToast from "@/app/utils/showToast";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { ArrowUp, Plus, Sparkles } from "lucide-react";
import BubbleChat from "./bubbleChat";
import { Link } from "@/i18n/navigation";
import { addConversation } from "@/app/features/ai/aiSlice";

interface IChatConversationPage {
  chatId: string;
}

export default function ChatConversationPage({
  chatId,
}: IChatConversationPage) {
  const dispatch = useAppDispatch();
  // store
  const {
    fetchingChat,
    errorFetchingChat,
    chat,
    messageingNewChat,
    errorMessageNewChat,
  } = useAppSelector((state) => state.chatAssistant);
  const { user } = useAppSelector((state) => state.auth);

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!chatId) return;

    const fetchChat = async () => {
      try {
        await dispatch(getChat(chatId)).unwrap();
      } catch (error) {
        showToast({
          title: "AI Chat Assistant",
          description:
            typeof error === "string"
              ? error
              : errorFetchingChat || "Failed to fetch chat",
          type: "error",
        });
      }
    };

    fetchChat();
  }, [dispatch, chatId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;

    if (!message.trim()) return;

    try {
      dispatch(
        addConversation({
          chatId: chatId,
          userId: user?.id,
          content: message,
          role: "user",
        }),
      );
      setMessage("");
      const data = await dispatch(
        newMessageChat({
          question: message,
          role: "Citizen",
          userId: user.id,
          chatId: chatId,
          history: chat,
        }),
      ).unwrap();

      dispatch(
        addConversation({
          chatId: chatId,
          userId: user?.id,
          content: data.answer,
          role: "assistant",
        }),
      );
    } catch (error) {
      showToast({
        title: "AI Chat Assistant",
        description:
          errorMessageNewChat ?? "model is busy now please try again ",
        type: "error",
      });
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-gray-50/50">
      {/* Messages Area */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-6 mb-10 sm:px-6  ">
          {fetchingChat ? (
            <>
              <Skeleton className="h-16 w-3/4 rounded-2xl" />
              <Skeleton className="ml-auto h-16 w-2/3 rounded-2xl" />
              <Skeleton className="h-20 w-3/4 rounded-2xl" />
            </>
          ) : !chat?.length ? (
            <div className="flex flex-1 flex-col items-center justify-center py-20 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0784cc]/10 text-[#0784cc]">
                <Sparkles size={30} />
              </div>

              <h3 className="text-lg font-semibold text-gray-800">
                the chat not exist
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500 flex flex-col gap-3">
                make new chat ?
                <Link
                  type="button"
                  href={"/ai-chat"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0784cc] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0673b2]"
                >
                  <Plus size={18} />
                  New Chat
                </Link>
              </p>
            </div>
          ) : (
            chat.map((conversation) => (
              <div
                key={conversation._id}
                className={`flex w-full ${
                  conversation.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <BubbleChat
                  content={conversation.content}
                  createdAt={conversation.createdAt}
                  role={conversation.role}
                />
              </div>
            ))
          )}
        </div>
      </div>

      {/* Bottom Input Area */}
      <div className=" sticky bottom-3 shrink-0   px-4 py-4 sm:px-6">
        <div className="mx-auto w-full max-w-4xl">
          <form
            onSubmit={handleSubmit}
            className="group flex items-end gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-2 shadow-sm transition-all duration-200 focus-within:border-[#0784cc]/60 focus-within:bg-white focus-within:shadow-md"
          >
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={fetchingChat || messageingNewChat}
              placeholder="Ask anything about Wasla..."
              rows={1}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
              className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 disabled:cursor-not-allowed"
            />

            <button
              type="submit"
              disabled={!message.trim() || fetchingChat || messageingNewChat}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0784cc] text-white shadow-sm transition-all duration-200 hover:bg-[#0673b2] hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
              aria-label="Send message"
            >
              <ArrowUp size={21} strokeWidth={2.5} />
            </button>
          </form>

          <p className="mt-2 text-center text-[11px] text-gray-400">
            AI can make mistakes. Please verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
