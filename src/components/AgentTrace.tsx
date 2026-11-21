import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type Line = {
  text: string;
  tone?: "muted" | "accent" | "ok";
  waitMs?: number;
};

const PRE_APPROVAL: Line[] = [
  { text: "$ agent.run --task forecast.demand", tone: "muted", waitMs: 400 },
  { text: "→ plan: gather history · fit model · explain drivers", waitMs: 700 },
  { text: "→ tool: duckdb.query(sales_daily)", waitMs: 600 },
  { text: "  rows=18,420  cols=[date, sku, units]", tone: "muted", waitMs: 650 },
  { text: "→ summary: YoY +12.4% · seasonality peak in Q4", waitMs: 700 },
  { text: "⚠ Approval required before publishing forecast", tone: "accent", waitMs: 200 },
];

const POST_APPROVAL: Line[] = [
  { text: "✓ approved by operator", tone: "ok", waitMs: 450 },
  { text: "→ explain: promo lift 0.18 · weather residual 0.04", waitMs: 650 },
  { text: "→ forecast ready · confidence band attached", tone: "ok", waitMs: 800 },
];

const ALL_LINES = [...PRE_APPROVAL, ...POST_APPROVAL];

export default function AgentTrace() {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [lines, setLines] = useState<Line[]>([]);
  const [phase, setPhase] = useState<"idle" | "running" | "waiting" | "finishing" | "done">(
    "idle",
  );
  const [typing, setTyping] = useState(false);
  const timers = useRef<number[]>([]);
  const runId = useRef(0);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
  }, []);

  const playSequence = useCallback(
    (sequence: Line[], onComplete: () => void, currentRun: number) => {
      let i = 0;
      const step = () => {
        if (currentRun !== runId.current) return;
        if (i >= sequence.length) {
          onComplete();
          return;
        }
        const line = sequence[i];
        setLines((prev) => [...prev, line]);
        i += 1;
        schedule(step, line.waitMs ?? 500);
      };
      step();
    },
    [schedule],
  );

  const startRun = useCallback(() => {
    clearTimers();
    runId.current += 1;
    const currentRun = runId.current;
    setLines([]);
    setPhase("running");
    setTyping(true);
    playSequence(
      PRE_APPROVAL,
      () => {
        if (currentRun !== runId.current) return;
        setPhase("waiting");
        setTyping(false);
      },
      currentRun,
    );
  }, [playSequence]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) {
      clearTimers();
      setLines(ALL_LINES.map(({ text, tone }) => ({ text, tone })));
      setPhase("done");
      setTyping(false);
      return;
    }

    if (!visible) {
      clearTimers();
      return;
    }

    if (phase === "idle" || (phase === "done" && lines.length === 0)) {
      startRun();
    } else if (phase === "running" && lines.length === 0) {
      startRun();
    }

    return () => clearTimers();
  }, [reduced, visible]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (reduced || !visible || phase !== "done") return;
    schedule(() => {
      setLines([]);
      setPhase("idle");
    }, 2200);
  }, [phase, reduced, visible, schedule]);

  useEffect(() => {
    if (!reduced && visible && phase === "idle") {
      startRun();
    }
  }, [phase, reduced, visible, startRun]);

  const onApprove = () => {
    if (phase !== "waiting") return;
    const currentRun = runId.current;
    setPhase("finishing");
    setTyping(true);
    playSequence(
      POST_APPROVAL,
      () => {
        if (currentRun !== runId.current) return;
        setPhase("done");
        setTyping(false);
      },
      currentRun,
    );
  };

  return (
    <div className="trace" ref={rootRef} aria-live="polite">
      <div className="trace__bar">
        <span>
          <span className="trace__dot" aria-hidden="true" />
          agent.trace · live demo
        </span>
        <span>
          {phase === "waiting" ? "paused" : phase === "done" || reduced ? "complete" : "streaming"}
        </span>
      </div>
      <div className="trace__body" role="log" aria-label="Simulated agent run">
        {lines.map((line, i) => (
          <p
            key={`${line.text}-${i}`}
            className={`trace__line${line.tone ? ` trace__line--${line.tone}` : ""}`}
          >
            {line.text}
          </p>
        ))}
        {typing && !reduced && <span className="trace__cursor" aria-hidden="true" />}
      </div>
      <div className="trace__actions">
        <button
          type="button"
          className="trace__approve"
          onClick={onApprove}
          disabled={reduced || phase !== "waiting"}
        >
          {phase === "waiting" ? "Approve" : phase === "done" || reduced ? "Approved" : "Waiting…"}
        </button>
      </div>
    </div>
  );
}
