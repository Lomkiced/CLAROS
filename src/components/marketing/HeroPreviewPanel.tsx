"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEMO_KITS } from "@/lib/demo-kit";
import { cn } from "@/lib/utils";
import { formatTimestamp } from "@/lib/youtube";

const SAMPLE_KIT = DEMO_KITS[0];
const PREVIEW_ITEMS = SAMPLE_KIT.actionItems.slice(0, 4);
const PREVIEW_CARD = SAMPLE_KIT.flashcards[0];
const PREVIEW_QUIZ = SAMPLE_KIT.quizQuestions[0];

export function HeroPreviewPanel() {
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(
        PREVIEW_ITEMS.map((item) => [item.id, item.isCompleted])
      )
  );
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const completedCount = PREVIEW_ITEMS.filter(
    (item) => completedMap[item.id]
  ).length;
  const pct = Math.round((completedCount / PREVIEW_ITEMS.length) * 100);

  const toggleItem = (id: string) => {
    setCompletedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <p className="truncate text-xs font-medium text-foreground">
          {SAMPLE_KIT.title}
        </p>
        <Badge variant="secondary" className="shrink-0">
          Tutorial
        </Badge>
      </div>

      <Tabs defaultValue="checklist" className="w-full gap-0">
        <TabsList
          variant="line"
          className="grid h-10 w-full grid-cols-3 border-b border-border px-2"
        >
          <TabsTrigger value="checklist" className="text-xs">
            Checklist
          </TabsTrigger>
          <TabsTrigger value="flashcards" className="text-xs">
            Flashcards
          </TabsTrigger>
          <TabsTrigger value="quiz" className="text-xs">
            Quiz
          </TabsTrigger>
        </TabsList>

        <TabsContent value="checklist" className="p-4 space-y-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs tabular-nums">
              <span className="font-medium text-foreground">
                Execution progress
              </span>
              <span className="text-muted-foreground">
                {completedCount} / {PREVIEW_ITEMS.length} ({pct}%)
              </span>
            </div>
            <Progress value={pct} indicatorClassName="bg-success" />
          </div>

          <ul className="divide-y divide-border border-t border-border">
            {PREVIEW_ITEMS.map((item) => {
              const done = Boolean(completedMap[item.id]);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={done}
                    className="flex w-full cursor-pointer items-start gap-3 py-2.5 text-left transition-colors hover:bg-secondary/50"
                  >
                    <span className="mt-0.5 shrink-0">
                      {done ? (
                        <span className="inline-flex size-4 items-center justify-center rounded-full bg-success text-success-foreground">
                          <Check className="size-2.5" aria-hidden="true" />
                        </span>
                      ) : (
                        <span className="inline-block size-4 rounded-full border border-input bg-card" />
                      )}
                    </span>
                    <span
                      className={cn(
                        "flex-1 text-xs leading-snug",
                        done
                          ? "text-muted-foreground line-through"
                          : "text-foreground"
                      )}
                    >
                      {item.title}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums">
                      {formatTimestamp(item.timestampSeconds)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </TabsContent>

        <TabsContent value="flashcards" className="p-4">
          <button
            type="button"
            onClick={() => setIsFlipped((prev) => !prev)}
            className="flex min-h-48 w-full cursor-pointer flex-col justify-between rounded-md border border-border bg-background p-4 text-left transition-colors hover:border-input"
          >
            <div className="flex items-center justify-between">
              <Badge variant="secondary">
                {isFlipped ? "Answer" : "Prompt"}
              </Badge>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                1 / {SAMPLE_KIT.flashcards.length}
              </span>
            </div>
            <p className="my-4 text-sm font-medium leading-relaxed text-foreground">
              {isFlipped ? PREVIEW_CARD.back : PREVIEW_CARD.front}
            </p>
            <span className="text-xs text-muted-foreground">
              Click to flip to {isFlipped ? "prompt" : "answer"}
            </span>
          </button>
        </TabsContent>

        <TabsContent value="quiz" className="p-4 space-y-3">
          <p className="text-xs font-medium leading-relaxed text-foreground">
            {PREVIEW_QUIZ.question}
          </p>
          <div className="space-y-1.5">
            {PREVIEW_QUIZ.options.slice(0, 3).map((option, index) => {
              const isAnswered = selectedOption !== null;
              const isSelected = selectedOption === index;
              const isRight = index === PREVIEW_QUIZ.correctIndex;

              return (
                <button
                  key={option}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => setSelectedOption(index)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-left text-xs transition-colors",
                    !isAnswered && "cursor-pointer hover:bg-secondary",
                    isAnswered && isRight && "bg-secondary text-foreground",
                    isAnswered &&
                      isSelected &&
                      !isRight &&
                      "text-destructive"
                  )}
                >
                  <span>{option}</span>
                  {isAnswered && isRight ? (
                    <span className="inline-flex shrink-0 items-center gap-1 font-medium text-foreground">
                      <span className="inline-flex size-3.5 items-center justify-center rounded-full bg-success text-success-foreground">
                        <Check className="size-2.5" aria-hidden="true" />
                      </span>
                      Correct
                    </span>
                  ) : null}
                  {isAnswered && isSelected && !isRight ? (
                    <span className="shrink-0 font-medium text-destructive">
                      Incorrect
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          {selectedOption !== null ? (
            <button
              type="button"
              onClick={() => setSelectedOption(null)}
              className="cursor-pointer text-xs font-medium text-foreground underline underline-offset-4"
            >
              Reset question
            </button>
          ) : null}
        </TabsContent>
      </Tabs>

      <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
        <span>Interactive preview</span>
        <Link
          href={`/kit/${SAMPLE_KIT.slug}`}
          className="font-medium text-foreground underline underline-offset-4"
        >
          Open full workspace
        </Link>
      </div>
    </div>
  );
}
