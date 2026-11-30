
"use client";

import { Bell } from "lucide-react";

interface INotificationBell {
  count: number;
  onClick: () => void;
}

const NotificationBell = ({
  count = 0,
  onClick,
}: INotificationBell) => {
    const unReadCount=Number(count)
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Notifications${unReadCount > 0 ? `, ${count} unread` : ""}`}
      className="relative flex items-center justify-center
        rounded-full p-2 hover:bg-muted transition-colors"
    >
      <Bell  className="text-primary-color" size={25} strokeWidth={1.8} />

      {unReadCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5
          flex min-w-5 h-5 items-center justify-center
          rounded-full bg-primary px-1
          text-[11px] font-semibold text-primary-foreground
          ring-2 ring-surface"
        >
          {unReadCount > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
};

export default NotificationBell;
