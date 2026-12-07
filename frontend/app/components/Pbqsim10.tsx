import { useState } from "react";
import type { ChangeEvent, ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ChevronRight,
  Cloud,
  Database,
  Globe,
  Laptop,
  RotateCcw,
  Server,
  ShieldCheck,
  Target,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Host, HostOutput, PbqInvestigation, SimProps } from '../data/pbqTypes';


const C = {
  tableHead: "#1e3a8a",
  rowAlt: "#eaf0fb",
  panelBg: "#e2e8f0",
  tabIdle: "#cbd5e1",
  tabIdleText: "#1e293b",
  tabActiveText: "#1e3a8a",
  btn: "#334155",
};

const toList = (v?: string | string[] | null): string[] => (Array.isArray(v) ? v : v ? [v] : []);

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e3a8a] focus-visible:ring-offset-2";

const ICONS: Record<string, LucideIcon> = {
  laptop: Laptop,
  dns: Globe,
  proxy: ShieldCheck,
  app: Server,
  db: Database,
};

function HostButton({
  host,
  selected,
  onClick,
}: {
  host: Host;
  selected: boolean;
  onClick: () => void;
}) {
  const Icon = ICONS[host.icon] || Server;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex w-full items-center gap-3 rounded border px-3 py-2.5 text-left transition ${focus} ${
        selected
          ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
          : "border-gray-300 bg-white text-gray-900 hover:bg-[#eaf0fb]"
      }`}
    >
      <Icon
        size={22}
        strokeWidth={1.8}
        className={selected ? "text-white" : "text-[#1e3a8a]"}
        aria-hidden="true"
      />
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-5">{host.label}</span>
        <span
          className={`block font-mono text-xs ${selected ? "text-blue-100" : "text-gray-600"}`}
        >
          {host.ip}
        </span>
      </span>
    </button>
  );
}

function Node({
  icon: Icon,
  label,
  sub,
  accent,
}: {
  icon: LucideIcon;
  label: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center text-gray-900">
      <span
        className={`flex h-16 w-16 items-center justify-center rounded-full border-4 bg-white ${
          accent ? "border-red-500 text-red-600" : "border-[#1e3a8a] text-[#1e3a8a]"
        }`}
      >
        <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <span className="text-sm font-semibold">{label}</span>
      {sub && <span className="font-mono text-xs text-gray-600">{sub}</span>}
    </div>
  );
}

function Terminal({ output }: { output: HostOutput }) {
  const isLog = output.type === "proxyLog";
  return (
    <div className="overflow-hidden rounded-lg border-2 border-red-600 bg-[#2b2f3a] text-gray-200">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex shrink-0 gap-2" aria-hidden="true">
          <span className="h-3.5 w-3.5 rounded-full bg-[#ff5f57]" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#febc2e]" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="min-w-0 truncate text-center text-xs text-gray-400 sm:text-sm">{output.title}</span>
        <div className="hidden w-12 shrink-0 sm:block" aria-hidden="true" />
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-label={output.title}
        className="max-h-96 overflow-auto px-4 pb-5 pt-2 font-mono text-xs leading-relaxed sm:px-5 sm:text-sm"
      >
        {!isLog && <p className="mb-2 font-bold text-gray-300">Active Connections</p>}
        <table className="w-full min-w-[480px] border-collapse">
          <thead>
            <tr className="text-left text-gray-300">
              {output.columns.map((c) => (
                <th className="whitespace-nowrap pb-2 pr-8 font-bold" key={c}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {output.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td className="whitespace-nowrap py-1 pr-8 text-gray-200" key={j}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Feedback({ ok, children }: { ok?: boolean; children: ReactNode }) {
  return (
    <p
      role="status"
      className={`mt-2 text-sm leading-6 ${ok ? "text-green-700" : "text-red-700"}`}
    >
      {children}
    </p>
  );
}

type QKey = "host" | "executable" | "remediation";

interface Result {
  hostOk: boolean;
  executableOk: boolean;
  remediationOk: boolean;
  earned: number;
  possible: number;
}

export default function PbqInvestigationSim({ pbq, onScore, onSubmit }: SimProps<PbqInvestigation>) {
  const [hostId, setHostId] = useState<string | null>(null);
  const [outputId, setOutputId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<QKey, string>>({
    host: "",
    executable: "",
    remediation: "",
  });
  const [result, setResult] = useState<Result | null>(null);

  const q = pbq.questions;
  const locked = result !== null;
  const hostsById = Object.fromEntries(pbq.hosts.map((h) => [h.id, h]));
  const selectedHost = hostId ? hostsById[hostId] : null;
  const activeOutput =
    selectedHost?.outputs.find((o) => o.id === outputId) ?? selectedHost?.outputs[0];
  const ready = Object.values(answers).every(Boolean);

  function openHost(id: string) {
    setHostId(id);
    setOutputId(null);
  }

  const setAnswer = (key: QKey) => (e: ChangeEvent<HTMLSelectElement>) =>
    setAnswers((prev) => ({ ...prev, [key]: e.target.value }));

  function reset() {
    setHostId(null);
    setOutputId(null);
    setAnswers({ host: "", executable: "", remediation: "" });
    setResult(null);
  }

  function submit() {
    const hostOk = answers.host === q.host.correct;
    const executableOk = answers.executable === q.executable.correct;
    const remediationOk = answers.remediation === q.remediation.correct;
    const earned =
      (hostOk ? pbq.points.host : 0) +
      (executableOk ? pbq.points.executable : 0) +
      (remediationOk ? pbq.points.remediation : 0);
    const possible =
      pbq.points.host + pbq.points.executable + pbq.points.remediation;
    const next: Result = { hostOk, executableOk, remediationOk, earned, possible };

    setResult(next);
    if (onScore) onScore(pbq.id, earned, possible);
    if (onSubmit) onSubmit({ ...next, answers });
  }

  const gateway = hostsById[pbq.diagram.gatewayHostId];

  const selectCls = (ok?: boolean) =>
    `min-h-10 w-full rounded border p-2 text-gray-900 shadow-sm ${
      locked
        ? ok
          ? "border-green-500 bg-green-50"
          : "border-red-500 bg-red-50"
        : "border-gray-300 bg-white"
    }`;

  const questionRows: { key: QKey; ok?: boolean }[] = [
    { key: "host", ok: result?.hostOk },
    { key: "executable", ok: result?.executableOk },
    { key: "remediation", ok: result?.remediationOk },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="@container border border-gray-500 bg-white">
        <div className="grid gap-4 p-4 @[860px]:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="space-y-2 text-sm text-gray-800">
            <p className="font-bold">SIMULATION</p>
            {toList(pbq.scenario).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="pt-2 font-bold">INSTRUCTIONS</p>
            {toList(pbq.instructions).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </aside>

          <section className="min-w-0 rounded" style={{ background: C.panelBg }}>
            <div className="flex flex-wrap items-end justify-between gap-2 px-3 pt-3">
              <div className="flex">
                <span
                  className="rounded-t px-3 py-1.5 text-xs font-medium"
                  style={{ background: "#ffffff", color: C.tabActiveText }}
                >
                  Network
                </span>
              </div>
              <button
                onClick={reset}
                className="mb-1 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs text-white"
                style={{ background: C.btn }}
              >
                <RotateCcw size={13} /> Reset All Answers
              </button>
            </div>

            <div className="@container space-y-3 p-3">
      {/* Network diagram */}
      <section
        aria-label="Network diagram"
        className="border border-gray-300 bg-white p-3"
      >
        <div className="grid gap-4 @[760px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="grid gap-3 @[480px]:grid-cols-2">
            {pbq.diagram.domains.map((d) => (
              <div
                key={d.id}
                className="border border-gray-300 bg-[#e8eefb] p-3"
              >
                <p className="text-sm font-bold text-gray-900">{d.name}</p>
                <p className="mb-3 font-mono text-xs text-gray-600">{d.network}</p>
                <div className="flex flex-col gap-2">
                  {d.hostIds.map((id) => (
                    <HostButton
                      key={id}
                      host={hostsById[id]}
                      selected={hostId === id}
                      onClick={() => openHost(id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center justify-center gap-3 bg-gray-50 p-4">
            <p className="text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
              Outbound path
            </p>
            <div className="flex flex-col items-center gap-3 @[460px]:flex-row @[760px]:flex-col @[1060px]:flex-row">
              <Node icon={ShieldCheck} label={gateway.label} sub={gateway.ip} />
              <ArrowRight className="hidden text-[#1e3a8a] @[460px]:block @[760px]:hidden @[1060px]:block" aria-hidden="true" />
              <ArrowDown className="text-[#1e3a8a] @[460px]:hidden @[760px]:block @[1060px]:hidden" aria-hidden="true" />
              <Node icon={Cloud} label={pbq.diagram.internet.label} />
              <ArrowRight className="hidden text-[#1e3a8a] @[460px]:block @[760px]:hidden @[1060px]:block" aria-hidden="true" />
              <ArrowDown className="text-[#1e3a8a] @[460px]:hidden @[760px]:block @[1060px]:hidden" aria-hidden="true" />
              <Node
                icon={Target}
                label={pbq.diagram.target.label}
                sub={pbq.diagram.target.ip}
                accent
              />
            </div>
          </div>
        </div>
      </section>

      {/* Output terminal */}
      <section aria-label="Host output">
        {!selectedHost && (
          <p className="border border-dashed border-gray-400 bg-white px-5 py-8 text-center text-sm text-gray-600">
            Click a workstation or server above to review its output and logs.
          </p>
        )}

        {selectedHost && selectedHost.outputs.length === 0 && (
          <p className="border border-gray-300 bg-white px-5 py-8 text-center text-sm text-gray-600">
            No output is available for {selectedHost.label} ({selectedHost.ip}).
          </p>
        )}

        {selectedHost && activeOutput && (
          <>
            {selectedHost.outputs.length > 1 && (
              <div className="flex flex-wrap gap-1" role="tablist" aria-label={`${selectedHost.label} outputs`}>
                {selectedHost.outputs.map((o) => {
                  const on = o.id === activeOutput.id;
                  return (
                    <button
                      key={o.id}
                      role="tab"
                      aria-selected={on}
                      onClick={() => setOutputId(o.id)}
                      className="rounded-t px-3 py-1.5 text-xs font-medium transition-colors"
                      style={
                        on
                          ? { background: "#ffffff", color: C.tabActiveText }
                          : { background: C.tabIdle, color: C.tabIdleText }
                      }
                    >
                      {o.label}
                    </button>
                  );
                })}
              </div>
            )}
            <Terminal output={activeOutput} />
          </>
        )}
      </section>

      {/* Answers */}
      <section
        aria-label="Answer area"
        className="border border-gray-300 bg-white p-3"
      >
        <div className="grid gap-4 @[720px]:grid-cols-3">
          {questionRows.map(({ key, ok }) => {
            const question = q[key];
            const picked = answers[key];
            return (
              <div key={key} className="min-w-0">
                <label
                  htmlFor={`pi-${key}`}
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  {question.prompt}
                </label>
                <select
                  id={`pi-${key}`}
                  value={picked}
                  disabled={locked}
                  onChange={setAnswer(key)}
                  className={selectCls(ok)}
                >
                  <option value="">Select</option>
                  {question.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>

                {locked && (
                  <Feedback ok={ok}>
                    {ok ? "Correct." : `Not quite. Correct answer: ${question.correct}`}{" "}
                    {question.why}
                  </Feedback>
                )}
                {locked && !ok && pbq.distractors?.[key]?.[picked] && (
                  <Feedback ok={false}>
                    {picked}: {pbq.distractors[key][picked]}
                  </Feedback>
                )}
              </div>
            );
          })}
        </div>
      </section>
            </div>
          </section>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          onClick={submit}
          disabled={locked || !ready}
          className="flex items-center gap-2 rounded-lg px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-gray-400"
          style={{ background: C.tableHead }}
        >
          <span>Submit</span>
          <ChevronRight size={18} />
        </button>
        {!locked && !ready && (
          <span className="text-sm text-gray-600">
            Answer all three questions to continue.
          </span>
        )}
        {locked && (
          <div
            className={`rounded-lg border px-6 py-3 font-semibold ${
              result.earned === result.possible
                ? "border-green-300 bg-green-50 text-green-900"
                : "border-yellow-300 bg-yellow-50 text-yellow-900"
            }`}
          >
            Score: {result.earned} / {result.possible} points
          </div>
        )}
      </div>

      {locked && pbq.review?.tips && (
        <div className="space-y-3 border border-gray-500 bg-white p-5 text-sm">
          <h3 className="text-base font-bold text-gray-900">
            Explanation &amp; Review
          </h3>
          <ul className="list-disc space-y-1 pl-5 text-gray-700">
            {pbq.review.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}