"use client";

import { useState, useEffect, useMemo } from "react";
import { type Subject, type Question, questionsData } from "@/lib/questions";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { AIDoubtSolverDialog } from "./ai-doubt-solver-dialog";

interface QuestionViewProps {
  topicId: string | null;
}

export function QuestionView({ topicId }: QuestionViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const questions: Question[] = useMemo(() => {
    if (!topicId) return [];
    const allTopics = questionsData.flatMap((subject) => subject.topics);
    return allTopics.find((topic) => topic.id === topicId)?.questions ?? [];
  }, [topicId]);

  useEffect(() => {
    // Reset state when topic changes
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setIsCorrect(null);
  }, [topicId]);

  const currentQuestion = questions[currentQuestionIndex];

  if (!topicId || !currentQuestion) {
    return (
      <Card className="w-full">
        <CardContent className="p-6">
          <p className="text-center text-muted-foreground">
            Please select a subject and topic to begin.
          </p>
        </CardContent>
      </Card>
    );
  }

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setIsSubmitted(true);
    setIsCorrect(selectedAnswer === currentQuestion.correctAnswer);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
      setIsCorrect(null);
    } else {
      // Handle end of quiz
      alert("You've completed all questions in this topic!");
    }
  };

  const getOptionStyle = (optionId: string) => {
    if (!isSubmitted) return "";
    if (optionId === currentQuestion.correctAnswer) {
      return "bg-green-100 dark:bg-green-900/30 border-green-500";
    }
    if (optionId === selectedAnswer && optionId !== currentQuestion.correctAnswer) {
      return "bg-red-100 dark:bg-red-900/30 border-red-500";
    }
    return "";
  };

  return (
    <>
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Question {currentQuestionIndex + 1}
          </CardTitle>
          <CardDescription className="text-lg pt-2">{currentQuestion.question}</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={selectedAnswer ?? undefined}
            onValueChange={setSelectedAnswer}
            disabled={isSubmitted}
          >
            {currentQuestion.options.map((option) => (
              <div
                key={option.id}
                className={`flex items-center space-x-3 p-4 rounded-md border-2 transition-colors ${getOptionStyle(option.id)}`}
              >
                <RadioGroupItem value={option.id} id={option.id} />
                <Label htmlFor={option.id} className="flex-1 text-base cursor-pointer">
                  {option.text}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex-col items-start space-y-4">
          {isSubmitted && (
            <div className="w-full p-4 rounded-md flex items-center gap-4"
              style={{ backgroundColor: isCorrect ? 'hsl(var(--primary) / 0.1)' : 'hsl(var(--destructive) / 0.1)' }}>
                {isCorrect ? <CheckCircle2 className="h-6 w-6 text-primary"/> : <XCircle className="h-6 w-6 text-destructive"/>}
              <div>
                <h3 className="font-bold">{isCorrect ? "Correct!" : "Incorrect"}</h3>
                <p className="text-sm">{currentQuestion.explanation}</p>
                 {!isCorrect && (
                    <Button variant="link" className="p-0 h-auto mt-1" onClick={() => setIsDialogOpen(true)}>
                        <Sparkles className="h-4 w-4 mr-2"/> Ask AI Tutor
                    </Button>
                 )}
              </div>
            </div>
          )}
          
          <div className="flex justify-between w-full">
            <Badge variant="secondary">
              Difficulty: Medium
            </Badge>
            {isSubmitted ? (
              <Button onClick={handleNext}>Next Question</Button>
            ) : (
              <Button onClick={handleSubmit} disabled={!selectedAnswer}>
                Submit
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>
      {selectedAnswer && (
        <AIDoubtSolverDialog 
            isOpen={isDialogOpen}
            onOpenChange={setIsDialogOpen}
            question={currentQuestion}
            studentAnswer={selectedAnswer}
        />
      )}
    </>
  );
}
