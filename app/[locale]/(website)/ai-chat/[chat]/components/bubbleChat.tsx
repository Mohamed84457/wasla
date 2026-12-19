import MarkdownMessage from "@/app/components/markdownComponent";
import { formateDate } from "@/app/utils/formatDate";

interface IBubbleChat {
  content: string;
  createdAt: string;
  role: "user" | "assistant";
}

export default function BubbleChat({ content, createdAt, role }: IBubbleChat) {
  const isUser = role === "user";

  return (
    <div
      className={`group max-w-full rounded-2xl border p-4 shadow-sm transition-colors ${
        isUser
          ? "border-[#0784cc]/10 bg-[#0784cc]/[0.06] text-gray-800"
          : "border-gray-200 bg-white text-gray-800"
      }`}
    >
      {/* Message */}
      <p className="whitespace-pre-wrap break-words text-sm leading-7">
        <MarkdownMessage content={content} />
      </p>

      {/* Timestamp */}
      <div className="mt-3 flex items-center justify-end gap-2">
        <span className="text-[11px] font-medium text-gray-400">
          {formateDate(createdAt)}
        </span>
      </div>
    </div>
  );
}
