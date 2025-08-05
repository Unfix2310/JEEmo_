"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { QuestionView } from "@/components/question-view";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { questionsData, type Subject, type Topic } from "@/lib/questions";

export default function PracticePage() {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [topics, setTopics] = useState<Topic[]>([]);

  const handleSubjectChange = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    const subject = questionsData.find((s) => s.id === subjectId);
    setTopics(subject?.topics ?? []);
    setSelectedTopicId(null);
  };

  return (
    <>
      <Header title="Practice" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="max-w-4xl mx-auto w-full space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select onValueChange={handleSubjectChange} value={selectedSubjectId ?? undefined}>
              <SelectTrigger>
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Subjects</SelectLabel>
                  {questionsData.map((subject: Subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select
              onValueChange={setSelectedTopicId}
              disabled={!selectedSubjectId}
              value={selectedTopicId ?? undefined}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Topics</SelectLabel>
                  {topics.map((topic: Topic) => (
                    <SelectItem key={topic.id} value={topic.id}>
                      {topic.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <QuestionView topicId={selectedTopicId} />
        </div>
      </main>
    </>
  );
}
