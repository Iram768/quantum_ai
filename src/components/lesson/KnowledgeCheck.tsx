import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";

import type { LessonQuizQuestion } from "@/data/lessons/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function KnowledgeCheck({ questions }: { questions: LessonQuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctKey).length;
  const allAnswered = answeredCount === questions.length;

  const selectAnswer = (questionId: string, key: "A" | "B" | "C" | "D") => {
    setAnswers((prev) => ({ ...prev, [questionId]: key }));
  };

  const resetQuiz = () => {
    setAnswers({});
  };

  return (
    <section id="knowledge-check" className="scroll-mt-24">
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-primary">
        Self-Assessment
      </p>
      <h2 className="mt-2.5 text-3xl leading-tight sm:text-4xl">Knowledge Check</h2>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        Test your understanding with {questions.length} quick questions. Select an answer to receive
        immediate feedback and an explanation.
      </p>

      <div className="mt-8 space-y-6">
        {questions.map((q, idx) => {
          const chosen = answers[q.id];
          const isAnswered = chosen !== undefined;
          const isCorrect = chosen === q.correctKey;

          return (
            <fieldset key={q.id} className="paper p-6 sm:p-7">
              <legend className="sr-only">Question {idx + 1}</legend>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
                Question {idx + 1} of {questions.length}
              </p>
              <p className="mt-2 font-serif text-xl leading-snug text-foreground">{q.question}</p>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {q.options.map((opt) => {
                  const selected = chosen === opt.key;
                  const rightOption = opt.key === q.correctKey;

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => selectAnswer(q.id, opt.key)}
                      aria-pressed={selected}
                      className={cn(
                        "flex items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                        !isAnswered && "bg-surface/60 hover:border-primary/45 hover:bg-surface",
                        isAnswered && rightOption && "border-aqua bg-aqua/10 text-foreground",
                        isAnswered &&
                          selected &&
                          !rightOption &&
                          "border-negative/60 bg-negative/10 text-foreground",
                        isAnswered &&
                          !selected &&
                          !rightOption &&
                          "bg-card opacity-75 hover:opacity-100",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-medium",
                          isAnswered && rightOption
                            ? "border-aqua bg-aqua text-primary-foreground"
                            : isAnswered && selected && !rightOption
                              ? "border-negative bg-negative text-white"
                              : "bg-card text-muted-foreground",
                        )}
                      >
                        {opt.key}
                      </span>
                      <span className="leading-snug">{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  role="status"
                  className={cn(
                    "mt-5 flex items-start gap-3 rounded-lg border px-4 py-3.5 text-sm leading-relaxed",
                    isCorrect
                      ? "border-aqua/50 bg-aqua/10 text-foreground"
                      : "border-negative/45 bg-negative/10 text-foreground",
                  )}
                >
                  {isCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle className="mt-0.5 size-4 shrink-0 text-negative" aria-hidden="true" />
                  )}
                  <div>
                    <span className="font-medium">
                      {isCorrect
                        ? "Correct. "
                        : `Not quite — the correct answer is ${q.correctKey}. `}
                    </span>
                    <span className="text-foreground/85">{q.explanation}</span>
                  </div>
                </div>
              )}
            </fieldset>
          );
        })}
      </div>

      {/* Score Summary */}
      <div className="paper mt-8 flex flex-wrap items-center justify-between gap-4 border-l-4 border-l-primary bg-surface/70 p-6">
        <div>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground">
            {allAnswered ? "Quiz Complete" : "Your Score"}
          </p>
          <p className="mt-1 font-serif text-2xl text-foreground" data-testid="quiz-score">
            {correctCount} / {questions.length} correct
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {allAnswered
              ? correctCount === questions.length
                ? "Excellent work! You have a solid grasp of mathematical functions."
                : correctCount >= 3
                  ? "Good progress! Review the explanations above for any questions you missed."
                  : "Take a moment to revisit the lesson sections and try again."
              : `Answered ${answeredCount} of ${questions.length} questions.`}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={resetQuiz}
          disabled={answeredCount === 0}
          className="bg-card"
        >
          <RotateCcw className="size-4" />
          Try Again
        </Button>
      </div>
    </section>
  );
}
