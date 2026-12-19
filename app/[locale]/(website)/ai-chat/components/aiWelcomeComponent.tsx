"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
// icons
import { Sparkles, ArrowUp } from "lucide-react";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
// thunks
import { newMessageChat } from "@/app/features/ai/aithunks";
// slices
import { setNewChat } from "@/app/features/ai/aiSlice";
import { Spinner } from "@/components/ui/spinner";

export default function AIWelcomeComponent() {
  // router
  const router = useRouter();

  // store
  const dispatch = useAppDispatch();
  const { messageingNewChat, errorMessageNewChat } = useAppSelector(
    (state) => state.chatAssistant,
  );
  // user
  const { user } = useAppSelector((state) => state.auth);

  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const value = message.trim();
    if (!value || !user) return;
    const data = await dispatch(
      newMessageChat({
        question: value,
        userId: user?.id,
        role: "Citizen",
        history: [],
      }),
    ).unwrap();
    console.log(data);
    dispatch(setNewChat({ userId: user.id, chatId: data.chatId }));
    router.push(`/ai-chat/${data.chatId}`);
    setMessage("");
  };

  return (
    <div className="flex h-full w-full items-center justify-center bg-white px-4">
      <div className="w-full max-w-2xl -mt-10">
        {/* Welcome */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0784cc]">
            <Sparkles size={28} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What can I help you with?
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-500 sm:text-base">
            Welcome to Wasla AI. Ask questions about our services, policies,
            public reports, or how to use the platform. I'm here to help you.
          </p>
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition focus-within:border-[#0784cc] focus-within:shadow-md"
        >
          <textarea
            disabled={messageingNewChat}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as any);
              }
            }}
            placeholder="Ask anything about Wasla..."
            rows={2}
            className="w-full resize-none bg-transparent px-2 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400"
          />

          <div className="flex items-center justify-end">
            <button
              type="submit"
              disabled={!message.trim() || messageingNewChat}
              className={`flex h-10 w-10 items-center justify-center rounded-xl bg-[#0784cc] text-white transition hover:bg-[#0673b2] disabled:cursor-not-allowed disabled:opacity-40`}
              aria-label="Send message"
            >
              {messageingNewChat ? <Spinner /> : <ArrowUp size={20} />}
            </button>
          </div>
        </form>

        <p className="mt-4 text-center text-xs text-gray-400">
          Wasla AI can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  );
}
