"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, PanelLeft, PanelLeftClose, X } from "lucide-react";

// Components
import AIChatSidebar from "./aichatSidebar";
import { Skeleton } from "@/components/ui/skeleton";

// Store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";

// Thunks
import {
  changeChatName,
  deleteChat,
  makeUser,
} from "@/app/features/ai/aithunks";
import showToast from "@/app/utils/showToast";
import ConfirmDialog from "@/app/components/Ui/Home/confirmDialog";
import EditDialog from "@/app/components/Ui/Home/editDialog";

const SIDEBAR_ID = "ai-chat-sidebar";

export default function LayoutComponent({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [chatId, setChatId] = useState<string | null>(null);

  const [openEdit, setOpenEdit] = useState(false);
  const [value, setValue] = useState("");

  const dispatch = useAppDispatch();
  const pathname = usePathname();

  const { user, isLoading, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  const {
    isauth,
    isauthing,
    errorAuth,
    errorDeleteChat,
    deletingChat,
    namingChat,
    errorNameChat,
  } = useAppSelector((state) => state.chatAssistant);

  // Two independent states so the first paint is correct on every screen size
  // (no JS measurement needed, so no flash and no hydration mismatch):
  // - desktopOpen: collapsible inline sidebar (md and up), open by default
  // - mobileOpen:  off-canvas drawer (below md), closed by default
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const initializedUser = useRef<string | null>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prevMobileOpen = useRef(false);

  // Initialize the AI user
  useEffect(() => {
    if (!isInitialized || isLoading || !user?.id) return;

    if (initializedUser.current === user.id) return;

    const initializeAIUser = async () => {
      try {
        await dispatch(
          makeUser({
            id: user.id,
            email: user.email,
            fullName: user.fullName,
          }),
        ).unwrap();

        initializedUser.current = user.id;
      } catch (err) {
        showToast({
          title: "AI Chat",
          description:
            err instanceof Error
              ? err.message
              : errorAuth || "Something went wrong.",
          type: "error",
        });
      }
    };

    initializeAIUser();
  }, [
    dispatch,
    user?.id,
    user?.email,
    user?.fullName,
    isInitialized,
    isLoading,
    errorAuth,
  ]);

  // Close the drawer after navigating (e.g. picking a chat)
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close the drawer with Escape
  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Reset the drawer when the screen grows to desktop size, so it doesn't
  // reappear already open after rotating the device or resizing the window
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");

    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };

    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Move focus into the drawer when it opens, and back to the menu button when it closes
  useEffect(() => {
    if (prevMobileOpen.current === mobileOpen) return;
    prevMobileOpen.current = mobileOpen;

    (mobileOpen ? closeButtonRef : openButtonRef).current?.focus();
  }, [mobileOpen]);

  // Close the drawer when a link (or anything marked data-sidebar-close) inside it is clicked
  const handleSidebarClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, [data-sidebar-close]")) setMobileOpen(false);
  };

  // handel close dialog
  const closeConfirmationDialog = () => {
    setChatId(null);
    setOpen(false);
  };
  // handel open dialog
  const handleOpenConfirmDialog = (id: string) => {
    setChatId(id);
    setOpen(true);
  };
  // handel close edit dialog
  const closeConfirmationEditDialog = () => {
    setOpenEdit(false);
  };
  // handel open edit dialog
  const handleOpenConfirmEditDialog = (value: string, chatId: string) => {
    setValue(value);
    setChatId(chatId);
    setOpenEdit(true);
  };

  // handle change value
  const handleonchange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  // handle Change Chat Name
  const handleChangeChatName = async () => {
   
    closeConfirmationEditDialog();
    try {
      if (!user || !chatId) return;
      await dispatch(
        changeChatName({ chatId: chatId, userId: user?.id, title: value }),
      ).unwrap();

      showToast({
        title: "Ai chat",
        description: "chat name change success",
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Ai chat",
        description: errorNameChat,
        type: "error",
      });
    } finally {
      setChatId(null);
    }
  };

  // handle delete chat
  const handleDeleteChat = async () => {
    try {
      if (!user || !chatId) return;
      closeConfirmationDialog();
      await dispatch(deleteChat({ chatId: chatId, userId: user?.id })).unwrap();
      showToast({
        title: "Ai chat",
        description: "chat delete success",
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Ai chat",
        description: errorDeleteChat,
        type: "error",
      });
    } finally {
      setChatId(null);
    }
  };

  // Loading
  if (!isInitialized || isLoading || isauthing || deletingChat || namingChat) {
    return (
      <div className="flex h-[calc(100dvh-64px)] overflow-hidden bg-white">
        <aside className="hidden w-[280px] shrink-0 border-r border-gray-200 p-4 md:block">
          <Skeleton className="mb-6 h-10 w-full" />
          <Skeleton className="mb-5 h-11 w-full" />
          <Skeleton className="mb-4 h-9 w-full" />
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-11 w-full rounded-xl" />
            ))}
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col items-center justify-center p-6">
          <Skeleton className="mb-4 h-12 w-12 rounded-xl" />
          <Skeleton className="mb-3 h-5 w-48" />
          <Skeleton className="mb-8 h-4 w-64" />
          <Skeleton className="h-14 w-full max-w-2xl rounded-xl" />
        </main>
      </div>
    );
  }

  // AI authentication error
  if (!isauth) {
    return (
      <div className="flex h-[calc(100dvh-64px)] items-center justify-center px-4">
        <div className="text-center">
          <h2 className="font-semibold text-gray-800">
            Unable to initialize AI Chat
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {errorAuth || "Please try again later."}
          </p>
        </div>
      </div>
    );
  }

  const toggleButtonClass =
    "flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 shadow-sm transition hover:bg-gray-100 hover:text-[#0784cc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0784cc]";

  return (
    <div className="relative flex h-[calc(100dvh-64px)] overflow-hidden bg-white">
      {/* Backdrop (mobile only) */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`absolute inset-0 z-30 bg-black/40 transition-opacity duration-300 motion-reduce:transition-none md:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/*
        Sidebar
        - below md: off-canvas drawer that slides over the chat
        - md and up: inline sidebar that collapses to zero width
        `invisible` keeps the hidden sidebar out of the tab order and the
        accessibility tree.
      */}
      <aside
        id={SIDEBAR_ID}
        aria-label="Chat history"
        className={`absolute inset-y-0 left-0 z-[500]  w-[85%] max-w-[320px] overflow-hidden border-r border-gray-200 bg-white transition-all duration-300 ease-in-out motion-reduce:transition-none md:relative md:z-auto md:max-w-none md:shrink-0 md:translate-x-0 md:shadow-none ${
          mobileOpen
            ? "visible translate-x-0 shadow-2xl"
            : "invisible -translate-x-full"
        } ${
          desktopOpen
            ? "md:visible md:w-[280px]"
            : "md:invisible md:w-0 md:border-r-0"
        }`}
      >
        {/* Fixed inner width so the content doesn't squash while the desktop sidebar animates */}
        <div
          onClick={handleSidebarClick}
          className="flex h-full w-full flex-col md:w-[280px]"
        >
          {/* Drawer header (mobile only) */}
          <div className="flex h-12 shrink-0 items-center justify-between border-b border-gray-200 px-3 md:hidden">
            <span className="text-sm font-semibold text-gray-800">Chats</span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-[#0784cc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0784cc]"
            >
              <X size={19} />
            </button>
          </div>

          <div className="min-h-0 flex-1 z-[500]">
            <AIChatSidebar
              handleOpenConfirmDialog={handleOpenConfirmDialog}
              closeConfirmationDialog={closeConfirmationDialog}
              handleOpenConfirmEditDialog={handleOpenConfirmEditDialog}
            />
          </div>
        </div>
      </aside>

      {/* Chat Content */}
      <main className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <div className="absolute left-3 top-3 z-20">
          {/* Mobile: open the drawer */}
          <button
            ref={openButtonRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open sidebar"
            aria-controls={SIDEBAR_ID}
            aria-expanded={mobileOpen}
            className={`${toggleButtonClass} md:hidden`}
          >
            <Menu size={19} />
          </button>

          {/* Desktop: collapse / expand the sidebar */}
          <button
            type="button"
            onClick={() => setDesktopOpen((prev) => !prev)}
            aria-label={desktopOpen ? "Hide sidebar" : "Show sidebar"}
            aria-controls={SIDEBAR_ID}
            aria-expanded={desktopOpen}
            className={`${toggleButtonClass} hidden md:flex`}
          >
            {desktopOpen ? (
              <PanelLeftClose size={19} />
            ) : (
              <PanelLeft size={19} />
            )}
          </button>
        </div>

        {children}
      </main>

      <ConfirmDialog
        open={open}
        label="Deleting chat?"
        description="Are you sure you want to delete this chat? This action cannot be undone."
        onCancel={closeConfirmationDialog}
        onClick={() => handleDeleteChat()}
      />

      <EditDialog
        open={openEdit}
        title={value}
        onChange={handleonchange}
        label="Change Chat Name"
        description="Are you sure you want to change Name this chat? This action cannot be undone."
        onCancel={closeConfirmationEditDialog}
        onClick={() => handleChangeChatName()}
      />
    </div>
  );
}
