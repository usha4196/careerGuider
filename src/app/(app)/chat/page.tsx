import { ChatInterface } from '@/components/chat-interface';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ChatPage() {
  return (
    <div className="h-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            AI Chat Mentor
          </h1>
          <p className="text-muted-foreground">
            Your personal guide for all career-related questions.
          </p>
        </div>
      </div>
      <Card className="h-full overflow-hidden">
        <ChatInterface />
      </Card>
    </div>
  );
}
