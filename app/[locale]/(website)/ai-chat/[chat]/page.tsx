import ChatConversationPage from "./components/chatConversationPage";

interface IChatConversationPage {
  params: Promise<{ chat: string }>;
}

export default async function ChatPage({ params }: IChatConversationPage) {
  const { chat } = await params;
  return (
    <div className="h-dvh">
      <ChatConversationPage chatId={chat} />
    </div>
  );
}
