"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RequestsErrorProps {
  onRetry: () => void;
  isRetrying?: boolean;
  message?: string;
}

export default function RequestsError({
  onRetry,
  isRetrying = false,
  message = "We couldn't load your requests. Please check your connection and try again.",
}: RequestsErrorProps) {
  return (
    <div
      role="alert"
      className="w-full flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-red-200 bg-red-50/40 px-6 py-10 text-center dark:border-red-900/50 dark:bg-red-950/10"
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400">
        <AlertCircle size={32} />
      </div>

      <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Failed to Load Requests
      </h2>

      <p className="mb-6 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
        {message}
      </p>

      <Button
        onClick={onRetry}
        disabled={isRetrying}
        className="gap-2 bg-[#0784cc] hover:bg-[#0674b5]"
      >
        <RefreshCw size={16} className={isRetrying ? "animate-spin" : ""} />
        {isRetrying ? "Retrying..." : "Try Again"}
      </Button>
    </div>
  );
}
