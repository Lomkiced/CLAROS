import { formatTimestamp } from "@/lib/youtube";
import type { FullKitData, KitMode } from "@/types/kit";

const MODE_LABEL: Record<KitMode, string> = {
  STUDY: "Study",
  TUTORIAL: "Tutorial",
  EXECUTIVE: "Executive",
};

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"] as const;

interface PrintStudyGuideProps {
  kit: FullKitData;
}

/**
 * Print-only worksheet. Hidden on screen, rendered sequentially on paper.
 * Colors are forced to black on white by the `.print-guide` rules in globals.css.
 */
export function PrintStudyGuide({ kit }: PrintStudyGuideProps) {
  const actionItems = [...kit.actionItems].sort(
    (a, b) => a.orderIndex - b.orderIndex
  );
  const flashcards = [...kit.flashcards].sort(
    (a, b) => a.orderIndex - b.orderIndex
  );
  const quizQuestions = [...kit.quizQuestions].sort(
    (a, b) => a.orderIndex - b.orderIndex
  );

  return (
    <article className="print-guide hidden print:block">
      <header className="break-inside-avoid">
        <h1>{kit.title}</h1>
        <p className="print-meta">
          {kit.channelName ?? "Unknown channel"} · {MODE_LABEL[kit.mode]} mode
          {kit.durationSeconds
            ? ` · ${formatTimestamp(kit.durationSeconds)}`
            : ""}
        </p>
        <p className="print-meta">{kit.sourceUrl}</p>
      </header>

      <section>
        <h2>Executive Summary</h2>
        <p>{kit.summaryJson.tldr}</p>
      </section>

      <section>
        <h2>Key Takeaways</h2>
        <ul>
          {kit.summaryJson.keyTakeaways.map((takeaway, index) => (
            <li key={index} className="break-inside-avoid">
              {takeaway}
            </li>
          ))}
        </ul>
        {actionItems.length > 0 ? (
          <>
            <h3>Key moments</h3>
            <ul>
              {actionItems.map((item) => (
                <li key={item.id} className="break-inside-avoid">
                  <span className="print-mono">
                    {formatTimestamp(item.timestampSeconds)}
                  </span>{" "}
                  {item.title}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </section>

      <section>
        <h2>Action Checklist</h2>
        <ol className="print-checklist">
          {actionItems.map((item) => (
            <li key={item.id} className="break-inside-avoid">
              <span
                className="print-checkbox"
                aria-label={item.isCompleted ? "Completed" : "Not completed"}
              >
                {item.isCompleted ? (
                  <svg
                    viewBox="0 0 12 12"
                    width="9"
                    height="9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M2 6.5 5 9.5 10 3" />
                  </svg>
                ) : null}
              </span>
              <div>
                <p className="print-item-title">
                  {item.title}{" "}
                  <span className="print-mono">
                    ({formatTimestamp(item.timestampSeconds)})
                  </span>
                </p>
                <p>{item.description}</p>
                {item.codeOrToolSnippet ? (
                  <pre className="print-mono">{item.codeOrToolSnippet}</pre>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Flashcards</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Front</th>
              <th scope="col">Back</th>
            </tr>
          </thead>
          <tbody>
            {flashcards.map((card) => (
              <tr key={card.id} className="break-inside-avoid">
                <td>{card.front}</td>
                <td>{card.back}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Comprehension Quiz</h2>
        <ol>
          {quizQuestions.map((question) => (
            <li key={question.id} className="break-inside-avoid">
              <p className="print-item-title">{question.question}</p>
              <ul className="print-options">
                {question.options.map((option, index) => (
                  <li key={index}>
                    {OPTION_LETTERS[index] ?? index + 1}. {option}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="break-inside-avoid">
          <h3>Answer Key</h3>
          <ol>
            {quizQuestions.map((question) => (
              <li key={question.id}>
                <strong>
                  {OPTION_LETTERS[question.correctIndex] ??
                    question.correctIndex + 1}
                </strong>
                : {question.explanation}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </article>
  );
}
