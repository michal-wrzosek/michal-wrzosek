import { ArrowDownRightIcon } from "@heroicons/react/24/outline";
import { Metadata } from "next";
import Link from "next/link";

const sections = [
  {
    title: "Numbers from the talk",
    links: [
      {
        title: "GitHub Octoverse 2026",
        description:
          "Over 40% of pull requests in September started with an agent's first draft, up from 17% in March.",
        url: "https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/",
      },
      {
        title: "Google Cloud Next '26 keynote",
        description:
          "75% of all new code at Google is AI-generated and approved by engineers, up from 50% last fall.",
        url: "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/cloud-next-2026-sundar-pichai/",
      },
      {
        title: "Faros AI Engineering Report 2026 (PDF)",
        description:
          "22,000 developers: median time in PR review up 441.5%, PRs 51.3% bigger, 31.3% more PRs merged without any review.",
        url: "https://pages.faros.ai/hubfs/AI_Engineering_Report_2026_The_Acceleration_Whiplash_Faros.pdf",
      },
      {
        title: "60 million Copilot code reviews and counting",
        description:
          "Copilot code review is more than one in five code reviews on GitHub.",
        url: "https://github.blog/ai-and-ml/github-copilot/60-million-copilot-code-reviews-and-counting/",
      },
    ],
  },
  {
    title: "Software factories",
    links: [
      {
        title: "Abhi Aiyer at Agent Night, San Francisco (video)",
        description: "Mastra's open source software factory, live demo.",
        url: "https://www.youtube.com/watch?v=mkoyFIikxCc",
      },
      {
        title: "Agent Night recap by WorkOS",
        description: "Intake, triage, plan, build, review, and a human merges.",
        url: "https://workos.com/blog/agent-night-mastra-software-factory-demo-recap",
      },
      {
        title: "Mastra Factory",
        description: "Open source, alpha: npm create factory",
        url: "https://mastra.ai/factory",
      },
    ],
  },
  {
    title: "Review examples from the slides",
    links: [
      {
        title: "Intent: an agent's plan as a checklist",
        description: "manuelpastorv/peru-health-map #1",
        url: "https://github.com/manuelpastorv/peru-health-map/pull/1",
      },
      {
        title: "Architecture: a sequence diagram drawn by CodeRabbit",
        description: "projectdiscovery/nuclei #8358",
        url: "https://github.com/projectdiscovery/nuclei/pull/8358",
      },
      {
        title: "Evidence: before and after screenshots, tests that fail on trunk",
        description: "WordPress/gutenberg #73912",
        url: "https://github.com/WordPress/gutenberg/pull/73912",
      },
    ],
  },
  {
    title: "My projects",
    links: [
      {
        title: "gitwarren",
        description: "Review your agents' changes locally. Open source, GPL v3.",
        url: "https://github.com/klarluft/gitwarren-app",
      },
      {
        title: "pitupitu.chat",
        description:
          "Call your agents. An AI voice assistant and orchestrator you talk to in the app or on the phone.",
        url: "https://pitupitu.chat/",
      },
    ],
  },
];

export const metadata: Metadata = {
  title: "Code reviews and agentic workflows - devpulse Meetup No. 7",
  description:
    "Slides and sources from Michał Wrzosek's talk at devpulse Meetup No. 7 in Zwolle, 3 December 2026.",
};

export default function Page() {
  return (
    <div className="w-full md:w-320 md:mx-auto p-6 flex flex-col gap-10 border-t-2">
      <div className="max-w-220 flex flex-col gap-2">
        <div className="text-sm font-semibold uppercase">
          devpulse Meetup No. 7 · Zwolle · 3 December 2026
        </div>
        <h1 className="text-3xl md:text-5xl font-semibold">
          Code reviews and agentic workflows
        </h1>
        <div>How review changes when agents write the code.</div>
        <a
          href="/devpulse/code-reviews-and-agentic-workflows.pdf"
          className="mt-4 self-start text-xl font-semibold underline hover:no-underline"
        >
          Download the slides (PDF)
        </a>
      </div>
      {sections.map((section) => (
        <div key={section.title} className="flex flex-col gap-6">
          <h2 className="text-xl font-semibold uppercase">{section.title}</h2>
          {section.links.map(({ title, description, url }) => (
            <div key={url} className="max-w-220">
              <Link
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl font-semibold flex items-center gap-2 hover:underline"
              >
                {title}
                <ArrowDownRightIcon className="hidden md:block size-6 shrink-0" />
              </Link>
              <div>{description}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
