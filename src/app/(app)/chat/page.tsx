import { Header } from "@/components/layout/header";
import { EmotionChatBox } from "@/components/emotion-chat-box";

export default function ChatPage() {
  return (
    <div className="flex flex-col h-full">
      <Header title="AI Tutor" />
      <main className="flex-1 p-4 md:p-8 flex justify-center items-stretch">
        <EmotionChatBox />
      </main>
    </div>
  );
}
