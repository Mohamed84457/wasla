
import { MessageCircle } from "lucide-react";

export default function ChatEmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-muted/50 px-6 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-accent text-primary-color shadow-xs">
        <MessageCircle size={38} />
      </div>

      <h2 className="text-lg font-bold text-primary-text sm:text-xl">
        Your conversations
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-6 text-secondary-text">
        Select a conversation from the list to view messages and chat in real
        time on Wasla.
      </p>
    </div>
  );
}
