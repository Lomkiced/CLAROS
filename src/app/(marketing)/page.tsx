import Link from "next/link";
import { HeroInputBox } from "@/components/marketing/HeroInputBox";
import { HeroPreviewPanel } from "@/components/marketing/HeroPreviewPanel";
import { Badge } from "@/components/ui/badge";
import { DEMO_KITS } from "@/lib/demo-kit";
import type { KitMode } from "@/types/kit";

const MODE_LABEL: Record<KitMode, string> = {
  STUDY: "Study",
  TUTORIAL: "Tutorial",
  EXECUTIVE: "Executive",
};

const PURPOSE_AUDIENCES = [
  {
    audience: "Engineers & Builders",
    mode: "Tutorial mode",
    description:
      "Turn multi-hour technical walkthroughs into chronological build checklists with copy-ready commands and exact timestamp links.",
  },
  {
    audience: "Students & Researchers",
    mode: "Study mode",
    description:
      "Convert dense lectures and seminars into active-recall flashcards, self-grading multiple-choice quizzes, and concept mind maps.",
  },
  {
    audience: "Founders & Operators",
    mode: "Executive mode",
    description:
      "Distill long briefings, podcasts, and strategy talks into concise TL;DRs, key takeaways, and clear next-step plans.",
  },
] as const;

const OUTPUTS = [
  {
    title: "A checklist tied to the video",
    description: (
      <>
        Every step links to its moment in the video, like{" "}
        <span className="font-mono text-foreground">04:12</span>, with the
        commands and snippets you need ready to copy.
      </>
    ),
  },
  {
    title: "Flashcards",
    description:
      "Front and back cards that pull out the definitions, syntax and mental models worth remembering, ready to export to Anki.",
  },
  {
    title: "A short quiz",
    description:
      "Multiple-choice questions with an explanation for each answer, so you find gaps while the material is fresh.",
  },
  {
    title: "A mind map & study export",
    description:
      "The structure of the whole talk on one page, ready to copy to Notion, download as Markdown, or print as a clean study guide.",
  },
] as const;

export default function LandingPage() {
  return (
    <>
      <section className="relative overflow-x-clip border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
                Turn hours of video into clear, executable action.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Paste a YouTube tutorial, lecture, or briefing. Claros turns it
                into a split-screen workspace with timestamped checklists,
                flashcards, quizzes, and concept maps.
              </p>

              <div className="mt-6 rounded-lg border border-border bg-card p-4 sm:p-5">
                <HeroInputBox />
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                No account required to look around.{" "}
                <Link
                  href="/kit/demo-nextjs-saas-architecture"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Open the full example kit
                </Link>
              </p>
            </div>

            <div className="min-w-0 lg:col-span-5 lg:pt-1">
              <HeroPreviewPanel />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-x-clip border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight">
                Built to bridge watching and doing
              </h2>
              <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                Long videos pack valuable insight, yet most viewers finish a
                two-hour walkthrough without a single reusable note. Claros
                gives lectures, technical talks, and briefings a durable
                structure so you retain concepts faster and execute step by step.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-border border-y border-border">
                {PURPOSE_AUDIENCES.map((item) => (
                  <li key={item.audience} className="py-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-foreground">
                        {item.audience}
                      </h3>
                      <Badge variant="secondary">{item.mode}</Badge>
                    </div>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="max-w-xl text-2xl font-semibold tracking-tight">
            One video, four ways to keep what it taught you
          </h2>
          <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {OUTPUTS.map((output) => (
              <div key={output.title} className="border-t border-border pt-4">
                <dt className="text-base font-semibold">{output.title}</dt>
                <dd className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {output.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Example kits
            </h2>
            <Link
              href="/kits"
              className="text-sm font-medium text-foreground underline underline-offset-4"
            >
              Browse all kits
            </Link>
          </div>

          <ul className="mt-8 divide-y divide-border border-y border-border">
            {DEMO_KITS.map((kit) => (
              <li key={kit.id}>
                <Link
                  href={`/kit/${kit.slug}`}
                  className="group block py-5 transition-colors"
                >
                  <span className="block text-base font-semibold group-hover:underline group-hover:underline-offset-4">
                    {kit.title}
                  </span>
                  <span className="mt-1 block max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {kit.summaryJson.tldr}
                  </span>
                  <span className="mt-2 block text-xs text-muted-foreground tabular-nums">
                    {MODE_LABEL[kit.mode]} · {kit.actionItems.length} steps ·{" "}
                    {kit.flashcards.length} cards · {kit.quizQuestions.length}{" "}
                    questions
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
