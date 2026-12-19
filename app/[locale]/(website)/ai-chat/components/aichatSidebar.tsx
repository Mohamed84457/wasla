"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "@/i18n/navigation";
import {
  Plus,
  Search,
  MessageSquare,
  Sparkles,
  PanelLeftClose,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { getActiveChats } from "@/app/features/ai/aithunks";
import { setActiveChat } from "@/app/features/ai/aiSlice";
import { DropdownMenuChat } from "./dropdownChat";

interface AIChatSidebarProps {
  onNewChat?: () => void;
  onSelectChat?: (chatId: string) => void;
  onClose?: () => void;
  closeConfirmationDialog: () => void;
  handleOpenConfirmDialog: (id: string) => void;
  handleOpenConfirmEditDialog: (value: string, id: string) => void;
}

export default function AIChatSidebar({
  onNewChat,
  onClose,
  handleOpenConfirmDialog,
  handleOpenConfirmEditDialog,
}: AIChatSidebarProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { chats, activeChat, loading } = useAppSelector(
    (state) => state.chatAssistant,
  );

  const { user, isLoading, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  const [search, setSearch] = useState("");

  // Fetch chats after authentication initialization
  useEffect(() => {
    if (!isInitialized || isLoading || !user?.id) return;

    dispatch(getActiveChats(user.id));
  }, [dispatch, user?.id, isInitialized, isLoading]);

  // Filter chats
  const filteredChats = useMemo(() => {
    const query = search.trim().toLowerCase();

    return (
      chats && chats.filter((chat) => chat.title?.toLowerCase().includes(query))
    );
  }, [chats, search]);

  // New chat
  const handleNewChat = () => {
    if (onNewChat) {
      onNewChat();
      return;
    }

    router.push(`/ai-chat`);
  };

  // Select chat
  const handleSelectChat = (chatId: string) => {
    dispatch(setActiveChat(chatId));
    router.push(`/ai-chat/${chatId}`);
  };

  // Loading states
  if (!isInitialized || isLoading) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-gray-400">
        Loading user...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-gray-400">
        Please sign in to use Wasla AI.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-gray-400">
        Loading chats...
      </div>
    );
  }

  return (
    <aside className=" h-full w-full flex-col bg-gray-50   ">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0784cc] text-white">
            <Sparkles size={19} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-gray-800">Wasla AI</h2>
            <p className="text-xs text-gray-400">AI Assistant</p>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-200 hover:text-gray-700"
          >
            <PanelLeftClose size={18} />
          </button>
        )}
      </div>

      {/* New Chat */}
      <div className="px-3">
        <button
          type="button"
          onClick={handleNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0784cc] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0673b2]"
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-4">
        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 transition focus-within:border-[#0784cc]">
          <Search size={17} className="shrink-0 text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search conversations..."
            className="w-full bg-transparent py-2.5 text-sm text-gray-700 outline-none placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-3 pb-3">
        <div className="mb-3 flex items-center justify-between px-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Recent Chats
          </h3>

          <span className="text-xs text-gray-400">
            {filteredChats && filteredChats.length}
          </span>
        </div>

        <div className="space-y-1">
          {filteredChats?.map((chat) => {
            const isActive = activeChat === chat._id;

            return (
              <div
                key={chat._id}
                className={`group flex w-full items-center rounded-xl pr-2 transition ${
                  isActive
                    ? "bg-blue-50 text-[#0784cc]"
                    : "text-gray-600 hover:bg-gray-200/70"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectChat(chat._id)}
                  className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left"
                >
                  <MessageSquare size={17} className="shrink-0" />
                  <span className="flex-1 truncate text-sm font-medium">
                    {chat.title}
                  </span>
                </button>

                <div className="shrink-0 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100 has-[[data-state=open]]:opacity-100">
                  <DropdownMenuChat
                    handleOpenConfirmDialog={() =>
                      handleOpenConfirmDialog(chat._id)
                    }
                    handleOpenConfirmEditDialog={() =>
                      handleOpenConfirmEditDialog(chat.title, chat._id)
                    }
                  />
                </div>
              </div>
            );
          })}

          {filteredChats && filteredChats.length === 0 && (
            <div className="px-3 py-10 text-center">
              <MessageSquare size={25} className="mx-auto mb-2 text-gray-300" />

              <p className="text-sm text-gray-400">
                {search ? "No conversations found" : "No conversations yet"}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4 absolute bottom-2 ">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-[#0784cc]">
            {user.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-gray-800">
              {user.fullName || "Wasla User"}
            </p>

            <p className="text-xs text-gray-400">Wasla Member</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
