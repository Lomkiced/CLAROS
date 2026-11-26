import { formatTimestamp } from "@/lib/youtube";
import type { FullKitData, KitMode } from "@/types/kit";

/**
 * The slice of a hydrated kit the export helpers need. Pass the workspace's
 * live `actionItems` / `flashcards` state so exports reflect current progress.
 */
export type ExportableKit = Pick<
  FullKitData,
  | "slug"
  | "title"
  | "channelName"
  | "mode"
  | "sourceUrl"
  | "videoId"
  | "durationSeconds"
  | "summaryJson"
  | "actionItems"
  | "flashcards"
  | "quizQuestions"
>;

const MODE_LABEL: Record<KitMode, string> = {
  STUDY: "Study",
  TUTORIAL: "Tutorial",
  EXECUTIVE: "Executive",
};

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"] as const;

function optionLetter(index: number): string {
  return OPTION_LETTERS[index] ?? String(index + 1);
}

/** Deep link into the video at `seconds`, or null when the kit has no video. */
function youtubeDeepLink(kit: ExportableKit, seconds: number): string | null {
  if (!kit.videoId) {
    return null;
  }
  return `https://www.youtube.com/watch?v=${kit.videoId}&t=${Math.max(
    0,
    Math.floor(seconds)
  )}s`;
}

function timestampLabel(kit: ExportableKit, seconds: number): string {
  const label = formatTimestamp(seconds);
  const link = youtubeDeepLink(kit, seconds);
  return link ? `[${label}](${link})` : label;
}

/** Indent every line after the first so multi-line text stays inside a list item. */
function indentContinuation(text: string, spaces: number): string {
  const pad = " ".repeat(spaces);
  return text
    .split(/\r?\n/)
    .map((line, i) => (i === 0 ? line : line.length > 0 ? pad + line : line))
    .join("\n");
}

/** Fence long enough to safely wrap snippets that themselves contain ``` runs. */
function fenceFor(snippet: string): string {
  const longestRun = (snippet.match(/`{3,}/g) ?? []).reduce(
    (max, run) => Math.max(max, run.length),
    2
  );
  return "`".repeat(longestRun + 1);
}

function sortedByOrder<T extends { orderIndex: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.orderIndex - b.orderIndex);
}

export function formatKitAsMarkdown(kit: ExportableKit): string {
  const actionItems = sortedByOrder(kit.actionItems);
  const flashcards = sortedByOrder(kit.flashcards);
  const quizQuestions = sortedByOrder(kit.quizQuestions);
  const { summaryJson } = kit;

  const lines: string[] = [];

  lines.push(`# ${kit.title}`, "");
  lines.push(`- **Channel:** ${kit.channelName ?? "Unknown"}`);
  lines.push(`- **Mode:** ${MODE_LABEL[kit.mode]}`);
  lines.push(`- **Source:** ${kit.sourceUrl}`);
  lines.push(
    `- **Duration:** ${
      kit.durationSeconds ? formatTimestamp(kit.durationSeconds) : "Unknown"
    }`
  );
  lines.push("");

  lines.push("## Executive Summary", "", summaryJson.tldr, "");

  lines.push("## Key Takeaways", "");
  for (const takeaway of summaryJson.keyTakeaways) {
    lines.push(`- ${indentContinuation(takeaway, 2)}`);
  }
  if (actionItems.length > 0) {
    lines.push("", "**Key moments**", "");
    for (const item of actionItems) {
      lines.push(`- ${timestampLabel(kit, item.timestampSeconds)} ${item.title}`);
    }
  }
  lines.push("");

  lines.push("## Action Checklist", "");
  for (const item of actionItems) {
    const box = item.isCompleted ? "[x]" : "[ ]";
    lines.push(
      `- ${box} **${item.orderIndex + 1}. ${item.title}** (${timestampLabel(
        kit,
        item.timestampSeconds
      )})`
    );
    lines.push(`  ${indentContinuation(item.description, 2)}`);
    if (item.codeOrToolSnippet) {
      const fence = fenceFor(item.codeOrToolSnippet);
      lines.push("");
      lines.push(`  ${fence}`);
      lines.push(indentContinuation(`  ${item.codeOrToolSnippet}`, 2));
      lines.push(`  ${fence}`);
    }
  }
  lines.push("");

  lines.push("## Active-Recall Flashcards", "");
  for (const card of flashcards) {
    lines.push(`- **Q:** ${indentContinuation(card.front, 2)}`);
    lines.push(`  - **A:** ${indentContinuation(card.back, 4)}`);
  }
  lines.push("");

  lines.push("## Comprehension Quiz", "");
  quizQuestions.forEach((question, index) => {
    lines.push(`${index + 1}. ${indentContinuation(question.question, 3)}`);
    question.options.forEach((option, optionIndex) => {
      lines.push(`   - ${optionLetter(optionIndex)}. ${option}`);
    });
    lines.push("");
  });

  lines.push("### Answer Key", "");
  quizQuestions.forEach((question, index) => {
    lines.push(
      `${index + 1}. **${optionLetter(question.correctIndex)}**: ${indentContinuation(
        question.explanation,
        3
      )}`
    );
  });
  lines.push("");

  return lines.join("\n");
}

export async function copyKitForNotion(kit: ExportableKit): Promise<void> {
  await navigator.clipboard.writeText(formatKitAsMarkdown(kit));
}

function downloadBlob(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Revoke on a later tick so the browser has started the download.
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function downloadKitMarkdown(kit: ExportableKit): void {
  downloadBlob(
    formatKitAsMarkdown(kit),
    `${kit.slug}-action-kit.md`,
    "text/markdown;charset=utf-8"
  );
}

/** RFC 4180: always quote, and escape embedded double quotes by doubling them. */
function csvField(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export function formatKitAsAnkiCsv(kit: ExportableKit): string {
  const rows = [
    `${csvField("Front")},${csvField("Back")}`,
    ...sortedByOrder(kit.flashcards).map(
      (card) => `${csvField(card.front)},${csvField(card.back)}`
    ),
  ];
  return rows.join("\r\n") + "\r\n";
}

export function downloadAnkiCsv(kit: ExportableKit): void {
  downloadBlob(
    formatKitAsAnkiCsv(kit),
    `${kit.slug}-anki-deck.csv`,
    "text/csv;charset=utf-8"
  );
}

export function printKitStudyGuide(): void {
  window.print();
}
