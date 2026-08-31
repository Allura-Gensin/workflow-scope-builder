"use client";

import { useMemo, useState } from "react";

const requestUrl =
  "https://github.com/Allura-Gensin/workflow-scope-builder/issues/new?template=scope-request.yml";

type StartChoice = "form" | "file" | "schedule" | "manual";
type PlaceChoice = "file" | "one-tool" | "two-tools" | "new-app";
type DataChoice = "made-up" | "public" | "customer" | "regulated";
type ApprovalChoice = "owner" | "team" | "automatic";

const startLabels: Record<StartChoice, string> = {
  form: "A new form entry",
  file: "A new row or file",
  schedule: "A scheduled review",
  manual: "A person asks for it",
};

const placeLabels: Record<PlaceChoice, string> = {
  file: "A file or spreadsheet",
  "one-tool": "One tool your team already uses",
  "two-tools": "Two tools that need to connect",
  "new-app": "A new browser-based tool",
};

const dataLabels: Record<DataChoice, string> = {
  "made-up": "Made-up test information",
  public: "Public business information",
  customer: "Real customer information",
  regulated: "Health, financial, or other regulated information",
};

const approvalLabels: Record<ApprovalChoice, string> = {
  owner: "The owner reviews every result",
  team: "A named team member reviews exceptions",
  automatic: "No review is planned yet",
};

function recommendation(place: PlaceChoice, data: DataChoice, approval: ApprovalChoice) {
  if (data === "regulated") {
    return {
      label: "Needs a careful scope review",
      price: "Quoted only after privacy and access needs are clear",
      reason: "Regulated information needs stronger safeguards than this simple planning tool can confirm.",
      tone: "review",
    };
  }

  if (data === "customer" || approval === "automatic") {
    return {
      label: "Start with a workflow plan",
      price: "$125 fixed starting point",
      reason: "A short plan should name the information, approvals, and stop points before anything is built.",
      tone: "plan",
    };
  }

  if (place === "new-app") {
    return {
      label: "Small web tool",
      price: "From $300 after written scope",
      reason: "This needs a new screen or interface, so it belongs in a small app build rather than an automation-only task.",
      tone: "build",
    };
  }

  if (place === "two-tools") {
    return {
      label: "Connector test first",
      price: "Small paid test before a full quote",
      reason: "The exact connection should be proven with made-up information before pricing the full workflow.",
      tone: "review",
    };
  }

  return {
    label: "Small workflow build",
    price: "$500 fixed starting point",
    reason: "This fits one clear starting event, one file or team-owned tool, a safe test, and a simple handoff.",
    tone: "build",
  };
}

export default function Home() {
  const [start, setStart] = useState<StartChoice>("form");
  const [result, setResult] = useState("Add a ready item to an owner review list");
  const [place, setPlace] = useState<PlaceChoice>("file");
  const [data, setData] = useState<DataChoice>("made-up");
  const [approval, setApproval] = useState<ApprovalChoice>("owner");
  const [copied, setCopied] = useState(false);

  const fit = useMemo(() => recommendation(place, data, approval), [place, data, approval]);
  const safeResult = result.trim() || "A clearly named result";

  const brief = [
    "WORKFLOW BRIEF",
    `What starts it: ${startLabels[start]}`,
    `Desired result: ${safeResult}`,
    `Where it happens: ${placeLabels[place]}`,
    `Information used: ${dataLabels[data]}`,
    `Review step: ${approvalLabels[approval]}`,
    `Recommended starting path: ${fit.label} — ${fit.price}`,
    "Planning estimate only: Final scope and price are confirmed in writing.",
    "Safety boundary: Use made-up information first. Do not send passwords or private customer records in an inquiry.",
  ].join("\n");

  async function copyBrief() {
    await navigator.clipboard.writeText(brief);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Allure Labs workflow scope builder">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>Allure Labs</span>
        </a>
        <span className="header-label">Workflow Scope Builder</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">A clearer first step</p>
          <h1>Turn a messy workflow idea into a clear first build.</h1>
          <p className="hero-lede">
            Answer five simple questions. Get a plain-English brief you can copy and share.
            Nothing you enter is sent or saved.
          </p>
          <div className="trust-row" aria-label="Tool boundaries">
            <span>Runs in your browser</span>
            <span>No sign-up</span>
            <span>No customer data needed</span>
          </div>
        </div>
        <div className="hero-card" aria-label="What this tool creates">
          <span className="mini-kicker">YOUR RESULT</span>
          <strong>Copyable workflow brief</strong>
          <div className="mini-line"><span>1</span> What starts the work</div>
          <div className="mini-line"><span>2</span> What should happen next</div>
          <div className="mini-line"><span>3</span> Where a person stays in control</div>
        </div>
      </section>

      <section className="builder-shell" aria-labelledby="builder-title">
        <div className="builder-intro">
          <p className="eyebrow">Build the brief</p>
          <h2 id="builder-title">Five questions. No technical terms.</h2>
          <p>Use a made-up example. Keep private information out of the form.</p>
        </div>

        <div className="builder-grid">
          <form className="question-card" onSubmit={(event) => event.preventDefault()}>
            <label>
              <span className="question-number">1</span>
              What starts the work?
              <select value={start} onChange={(event) => setStart(event.target.value as StartChoice)}>
                {Object.entries(startLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>

            <label>
              <span className="question-number">2</span>
              What should happen next?
              <input
                value={result}
                maxLength={140}
                onChange={(event) => setResult(event.target.value)}
                placeholder="Example: Add a ready item to the owner review list"
              />
            </label>

            <label>
              <span className="question-number">3</span>
              Where should the work happen?
              <select value={place} onChange={(event) => setPlace(event.target.value as PlaceChoice)}>
                {Object.entries(placeLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>

            <label>
              <span className="question-number">4</span>
              What kind of information is involved?
              <select value={data} onChange={(event) => setData(event.target.value as DataChoice)}>
                {Object.entries(dataLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>

            <label>
              <span className="question-number">5</span>
              Who reviews the result?
              <select value={approval} onChange={(event) => setApproval(event.target.value as ApprovalChoice)}>
                {Object.entries(approvalLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
          </form>

          <aside className="result-card" aria-live="polite">
            <p className="eyebrow">Recommended starting path</p>
            <div className={`fit-badge fit-${fit.tone}`}>{fit.label}</div>
            <h3>{fit.price}</h3>
            <p className="estimate-note">Planning estimate, not a quote.</p>
            <p className="fit-reason">{fit.reason}</p>

            <div className="brief-preview">
              <div><span>Starts with</span><strong>{startLabels[start]}</strong></div>
              <div><span>Creates</span><strong>{safeResult}</strong></div>
              <div><span>Lives in</span><strong>{placeLabels[place]}</strong></div>
              <div><span>Review</span><strong>{approvalLabels[approval]}</strong></div>
            </div>

            <button className="copy-button" type="button" onClick={copyBrief}>
              {copied ? "Copied" : "Copy the brief"}
            </button>
            <a className="request-link" href={requestUrl}>
              Start a scope conversation
            </a>
            <p className="request-note">This opens a public request template. It is not an order or payment.</p>
          </aside>
        </div>
      </section>

      <section className="how-it-works">
        <div>
          <p className="eyebrow">What a good first build includes</p>
          <h2>Small enough to finish. Clear enough to trust.</h2>
        </div>
        <div className="principles">
          <article><span>01</span><h3>A clear starting event</h3><p>Everyone agrees on exactly what begins the work.</p></article>
          <article><span>02</span><h3>A made-up test</h3><p>The first run checks the agreed steps without using customer information.</p></article>
          <article><span>03</span><h3>A human review point</h3><p>Your team decides what is ready before anything goes live.</p></article>
        </div>
      </section>

      <footer>
        <div><strong>Allure Labs LLC</strong><span>Practical web tools and workflow automation.</span></div>
        <a href="https://github.com/Allura-Gensin/small-workflow-automation-demo">View the working example</a>
      </footer>
    </main>
  );
}
