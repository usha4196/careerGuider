'use client';

import { useState, useRef, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getAiMentorResponse } from '@/lib/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from './logo';

const chatSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});
type ChatFormValues = z.infer<typeof chatSchema>;

type Message = {
  id: number;
  role: 'user' | 'assistant';
  content: string;
};

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content:
        'Hello! I am your AI Career Mentor. Ask me anything about career options, required skills, or resources.',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<ChatFormValues>({
    resolver: zodResolver(chatSchema),
    defaultValues: { message: '' },
  });

  const onSubmit: SubmitHandler<ChatFormValues> = async (data) => {
    setIsLoading(true);
    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: data.message,
    };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    const result = await getAiMentorResponse({ question: data.message });

    let assistantMessageContent = '';
    if ('error' in result) {
      assistantMessageContent = `Sorry, I encountered an error: ${result.error}`;
    } else {
      assistantMessageContent = result.answer;
    }

    const assistantMessage: Message = {
      id: Date.now() + 1,
      role: 'assistant',
      content: assistantMessageContent,
    };
    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)]">
      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-start gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <Avatar className="h-8 w-8 border-2 border-primary">
                  <AvatarFallback>
                    <Logo className="text-sm" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-md rounded-lg p-3 text-sm',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                {message.content}
              </div>
              {message.role === 'user' && (
                 <Avatar className="h-8 w-8">
                    <AvatarImage src="https://picsum.photos/seed/user-chat/32/32" data-ai-hint="person face" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 justify-start">
               <Avatar className="h-8 w-8 border-2 border-primary">
                  <AvatarFallback>
                    <Logo className="text-sm" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-lg p-3">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2">
          <Input
            {...form.register('message')}
            placeholder="Ask about careers, skills, or resources..."
            autoComplete="off"
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
