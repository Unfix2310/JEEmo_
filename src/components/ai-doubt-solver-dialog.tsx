"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { type Question } from "@/lib/questions";
import { useToast } from "@/hooks/use-toast";
import { aiDoubtSolver } from "@/ai/flows/ai-doubt-solver";
import { Bot, Sparkles, User } from "lucide-react";
import { Skeleton } from "./ui/skeleton";

interface AIDoubtSolverDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  question: Question;
  studentAnswer: string;
}

export function AIDoubtSolverDialog({
  isOpen,
  onOpenChange,
  question,
  studentAnswer,
}: AIDoubtSolverDialogProps) {
  const [studentMessage, setStudentMessage] = useState("");
  const [explanation, setExplanation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentMessage) return;
    setIsLoading(true);
    setExplanation("");

    try {
      const result = await aiDoubtSolver({
        question: question.question,
        studentAnswer:
          question.options.find((o) => o.id === studentAnswer)?.text ?? "",
        correctAnswer:
          question.options.find((o) => o.id === question.correctAnswer)?.text ??
          "",
        studentMessage: studentMessage,
      });
      setExplanation(result.explanation);
    } catch (error) {
      console.error("AI Doubt Solver Error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get an explanation from the AI tutor.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
        setStudentMessage("");
        setExplanation("");
        setIsLoading(false);
    }, 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <Sparkles className="text-primary" />
            AI Doubt Solver
          </DialogTitle>
          <DialogDescription>
            Ask the AI tutor why your answer was incorrect.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          {!explanation && !isLoading && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid w-full gap-1.5">
                <Label htmlFor="message">Your question</Label>
                <Textarea
                  placeholder="e.g., Why is my answer B wrong?"
                  id="message"
                  value={studentMessage}
                  onChange={(e) => setStudentMessage(e.target.value)}
                />
              </div>
              <Button type="submit" disabled={!studentMessage || isLoading}>
                Get Explanation
              </Button>
            </form>
          )}
          
          {(isLoading || explanation) && (
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-6 h-6 mt-1 text-muted-foreground" />
                <div className="p-3 rounded-lg bg-secondary text-secondary-foreground">
                  {studentMessage}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Bot className="w-6 h-6 mt-1 text-primary" />
                <div className="p-3 rounded-lg bg-primary/10 flex-1">
                  {isLoading && !explanation && (
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-4/5" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                  )}
                  {explanation && (
                    <p className="whitespace-pre-wrap">{explanation}</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
