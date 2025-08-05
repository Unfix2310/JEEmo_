"use client";

import { useState, useRef, useEffect } from "react";
import { emotionAwareTutoring } from "@/ai/flows/emotion-aware-tutoring";
import { Bot, Send, User, Sparkles } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ScrollArea } from "./ui/scroll-area";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "./ui/skeleton";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "tutor";
  content: string;
}

const emotions = ["neutral", "frustrated", "confident", "confused", "excited"];
const topics = ["Thermodynamics", "Calculus", "Chemical Bonding"];
const difficulties = ["Easy", "Medium", "Hard"];

export function EmotionChatBox() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "tutor",
      content: "Hello! I'm your AI Tutor. Select a topic, difficulty, and tell me how you're feeling. Then, ask me anything!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedEmotion, setSelectedEmotion] = useState("neutral");
  const [selectedTopic, setSelectedTopic] = useState("Thermodynamics");
  const [selectedDifficulty, setSelectedDifficulty] = useState("Medium");
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
        }
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const result = await emotionAwareTutoring({
        studentMessage: input,
        emotion: selectedEmotion,
        topic: selectedTopic,
        difficulty: selectedDifficulty,
      });
      const tutorMessage: Message = { role: "tutor", content: result.tutoringResponse };
      setMessages((prev) => [...prev, tutorMessage]);
    } catch (error) {
      console.error("Emotion Aware Tutoring Error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get a response from the AI tutor.",
      });
      setMessages((prev) => [...prev, { role: 'tutor', content: 'Sorry, I encountered an error. Please try again.'}]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full h-full max-w-4xl mx-auto flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Sparkles className="text-primary"/> Emotion-Aware AI Tutor
        </CardTitle>
        <CardDescription>
          Your personal tutor that adapts to your emotional state.
        </CardDescription>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <Select value={selectedTopic} onValueChange={setSelectedTopic}>
            <SelectTrigger><SelectValue/></SelectTrigger>
            <SelectContent>
              {topics.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
            <SelectTrigger><SelectValue/></SelectTrigger>
            <SelectContent>
              {difficulties.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={selectedEmotion} onValueChange={setSelectedEmotion}>
            <SelectTrigger><SelectValue/></SelectTrigger>
            <SelectContent>
              {emotions.map(e => <SelectItem key={e} value={e} className="capitalize">{e}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-start gap-3",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "tutor" && (
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "p-3 rounded-lg max-w-sm md:max-w-md lg:max-w-lg",
                    message.role === "user"
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-primary/10"
                  )}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
                 {message.role === "user" && (
                  <Avatar>
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
                 <div className="flex items-start gap-3 justify-start">
                    <Avatar>
                        <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot />
                        </AvatarFallback>
                    </Avatar>
                    <div className="p-3 rounded-lg bg-primary/10 w-48">
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-4/5" />
                            <Skeleton className="h-4 w-full" />
                        </div>
                    </div>
                </div>
            )}
          </div>
        </ScrollArea>
        <div className="p-4 border-t bg-background">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question or explain your doubt..."
              disabled={isLoading}
              autoComplete="off"
            />
            <Button type="submit" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
