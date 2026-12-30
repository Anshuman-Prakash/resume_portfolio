import { Arrow, Reveal, SectionHead } from "@/components/editorial";

const AUTHOR = "Anshuman-Prakash";

const mergedQuery = (slug: string) =>
  `https://github.com/${slug}/pulls?q=is%3Apr+is%3Amerged+author%3A${AUTHOR}`;

const contributions = [
  {
    org: "AWS Labs",
    repo: "visual-asset-management-system",
    slug: "awslabs/visual-asset-management-system",
    desc: "Bug fixes across the CLI, backend, pipelines and web client — correct 404 and 403 handling, failed S3 archives reported as failures, a Bedrock grant covering cross-Region inference profiles, and accessibility fixes in the React UI — plus corrections to the uninstall and permissions docs.",
    tags: ["Python", "TypeScript", "React"],
    merged: 98,
  },
  {
    org: "Elastic",
    repo: "beats",
    slug: "elastic/beats",
    desc: "Documentation, field-description and error-text corrections across the Filebeat and Metricbeat references, reference config comments, the Palo Alto Networks module and EC2 autodiscover, plus newly documented options such as BEATS_OTEL_TRACES_DISABLE for the CEL input.",
    tags: ["Docs", "Go"],
    merged: 24,
  },
  {
    org: "Microsoft",
    repo: "hve-core",
    slug: "microsoft/hve-core",
    desc: "Documentation accuracy work — stale ms.date maintenance, corrected configuration tables, output directories, gate regexes and exit codes — and two fixes: an approval checkpoint before destructive installer rollback, and misrouted GitLab fuzz seeds.",
    tags: ["Docs"],
    merged: 40,
  },
  {
    org: "Elastic",
    repo: "elastic-agent",
    slug: "elastic/elastic-agent",
    desc: "Typo and grammar fixes in the agent's CLI help text, Helm chart documentation and EDOT guides.",
    tags: ["Docs", "Go"],
    merged: 9,
  },
  {
    org: "Google Cloud",
    repo: "k8s-aibom",
    slug: "GoogleCloudPlatform/k8s-aibom",
    desc: "Six new scraper detection patterns for AI/ML workloads — vLLM on ROCm and CPU, NVIDIA TensorRT-LLM, Speaches, LocalAI and faster-whisper — plus a CI check that evaluates the per-model recording rules in a real Prometheus.",
    tags: ["Go", "Kubernetes", "Prometheus"],
    merged: 7,
  },
  {
    org: "Elastic",
    repo: "eui",
    slug: "elastic/eui",
    desc: "Memoized Emotion style computations in EuiFormControlLayout, EuiPagination, EuiSteps, EuiTimeline, EuiModal and EuiHeaderSection to cut re-render cost.",
    tags: ["TypeScript", "React"],
    merged: 6,
  },
];

const singles = [
  {
    org: "AWS Labs",
    label: "awslabs/graphrag-toolkit",
    slug: "awslabs/graphrag-toolkit",
    note: "CloudFormation waiter fix and build-stage worker pool reuse",
    merged: 2,
  },
  {
    org: "Elastic",
    label: "elastic/apm-agent-java",
    slug: "elastic/apm-agent-java",
    note: "NoSuchMethodError in Log4j 2.7 log correlation",
    merged: 1,
  },
  {
    org: "Temporal",
    label: "temporalio/sdk-rust",
    slug: "temporalio/sdk-rust",
    note: "activity cancel tokens removed on completion",
    merged: 1,
  },
  {
    org: "Microsoft",
    label: "microsoft/agent-framework",
    slug: "microsoft/agent-framework",
    note: "Python MCP prompt-catalog replacement on refresh",
    merged: 1,
  },
  {
    org: "Kiwix",
    label: "kiwix/kiwix-android",
    slug: "kiwix/kiwix-android",
    note: "WiFi hotspot book-selection copy",
    merged: 1,
  },
  {
    org: "DevTrack",
    label: "Priyanshu-byte-coder/devtrack",
    slug: "Priyanshu-byte-coder/devtrack",
    note: "AI weekly summary kept after a page reload",
    merged: 2,
  },
];

const all = [...contributions, ...singles];
const TOTAL = all.reduce((n, c) => n + c.merged, 0);
const REPOS = all.length;

const byOrg = Object.entries(
  all.reduce<Record<string, number>>((acc, c) => {
    acc[c.org] = (acc[c.org] ?? 0) + c.merged;
    return acc;
  }, {}),
)
  .map(([org, count]) => ({ org, count }))
  .sort((a, b) => b.count - a.count);

const ORGS = byOrg.length;

const OpenSourceSection = () => {
  return (
    <section id="open-source" className="section">
      <div className="frame">
        <SectionHead
          index="05"
          kicker="Upstream work"
          title={<>Open <em>Source</em></>}
          aside={`${TOTAL} pull requests merged`}
        />

        <div className="grid-12 mb-14 md:mb-20 gap-y-8">
          <p className="col-span-12 md:col-start-3 md:col-span-8 lg:col-span-6 text-[1.05rem] leading-relaxed text-muted-foreground">
            Alongside my other work I contribute to large production codebases — reading unfamiliar code, following
            each project's contribution process, and landing small, reviewed changes. {TOTAL} pull requests have been
            merged across {REPOS} upstream repositories at {ORGS} organisations: 82 documentation,
            copy and stale-metadata corrections, 7 in k8s-aibom (six new AI/ML workload detection patterns and a Prometheus
            CI check), and 103 code fixes — most of them in awslabs/visual-asset-management-system, the rest in elastic/eui,
            elastic/apm-agent-java, microsoft/hve-core, temporalio/sdk-rust, awslabs/graphrag-toolkit, microsoft/agent-framework
            and Priyanshu-byte-coder/devtrack —
            spanning Go, Rust, TypeScript/React, Python, Java and Kotlin.
          </p>
          <ul className="col-span-12 md:col-start-3 md:col-span-8 lg:col-start-9 lg:col-span-4 flex flex-wrap gap-x-8 gap-y-3 self-end">
            {byOrg.map((o) => (
              <li key={o.org}>
                <span className="display block text-[1.75rem] leading-none text-accent">{o.count}</span>
                <span className="label mt-1 block text-muted-foreground">{o.org}</span>
              </li>
            ))}
          </ul>
        </div>

        <ol className="border-t border-foreground">
          {contributions.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i * 0.06} className="grid-12 gap-y-4 border-b border-border py-8 md:py-10">
              <span className="label col-span-2 md:col-span-1 pt-2 text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div className="col-span-10 md:col-span-5">
                <p className="label text-muted-foreground">{c.org}</p>
                <h3 className="display mt-2 text-[clamp(2rem,3.4vw,3rem)] leading-[1]">
                  <a href={mergedQuery(c.slug)} target="_blank" rel="noopener noreferrer" className="u-link inline-flex items-baseline gap-2">
                    {c.repo} <Arrow className="text-[0.5em]" />
                  </a>
                </h3>
                <p className="meta mt-3 text-muted-foreground">{c.tags.join(" / ")}</p>
              </div>
              <div className="col-span-10 col-start-3 md:col-start-7 md:col-span-6 md:pt-2">
                <p className="text-[0.975rem] leading-relaxed text-muted-foreground">{c.desc}</p>
                <p className="meta mt-4">
                  <span className="inline-flex items-center gap-1 border border-border px-2 py-1">
                    {c.merged} merged
                  </span>
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="grid-12 mt-8">
          <p className="label col-span-12 md:col-span-3 text-muted-foreground">Also merged</p>
          <ul className="col-span-12 md:col-span-9 mt-3 md:mt-0 space-y-2">
            {singles.map((s) => (
              <li key={s.slug} className="text-[0.975rem] leading-relaxed text-muted-foreground">
                <a href={mergedQuery(s.slug)} target="_blank" rel="noopener noreferrer" className="u-link text-foreground">
                  {s.label}
                </a>
                <span> — {s.note} ({s.merged} merged)</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="label mt-10 text-muted-foreground">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" aria-hidden="true" />
          Code contributions — not only documentation — in Go, Rust, TypeScript/React and Python.
        </p>
      </div>
    </section>
  );
};

export default OpenSourceSection;
