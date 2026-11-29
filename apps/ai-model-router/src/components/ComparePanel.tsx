"use client";

import { BudgetBlocked, BudgetWarning } from "./BudgetBanner";
import type { Model } from "@/lib/types";
import { useCompareViewModel, type CompareResponse } from "./use-compare-view-model";

export default function ComparePanel({ models }: { models: Model[] }) {
  const vm = useCompareViewModel();
  const { view } = vm;
  const enabled = models.filter((m) => m.enabled);

  return (
    <div className="space-y-2">
      {view.budgetBlock && <BudgetBlocked budget={view.budgetBlock} />}
      {view.warnPercent !== null && <BudgetWarning percent={view.warnPercent} />}

      <div className="grid gap-2 sm:grid-cols-2">
        <select
          aria-label="Model A"
          value={view.draft.modelA}
          onChange={(e) => vm.setModelA(e.target.value)}
          className="rounded-lg border border-[var(--border)] bg-[var(--panel-2)] px-3 py-1.5 text-sm"
        >
          <option value="">Model A</option>
          {enabled.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
        <select
          aria-label="Model B"
          value={view.draft.modelB}
          onChange={(e) => vm.setModelB(e.target.value)}
          className="rounded-lg border border-[var(--border)] bg-[var(--panel-2)] px-3 py-1.5 text-sm"
        >
          <option value="">Model B</option>
          {enabled.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <input
        type="text"
        aria-label="Prompt"
        value={view.draft.prompt}
        onChange={(e) => vm.setPrompt(e.target.value)}
        placeholder="Prompt to send to both"
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--panel-2)] px-3 py-1.5 text-sm"
      />
      <input
        type="text"
        aria-label="System prompt"
        value={vm.view.system}
        onChange={(e) => vm.setSystem(e.target.value)}
        placeholder="System prompt (optional)"
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--panel-2)] px-3 py-1.5 text-sm"
      />

      <div className="flex items-center gap-2">
        <button
          onClick={vm.run}
          disabled={view.busy || !view.resultReady}
          className="rounded-lg bg-[var(--accent)] px-4 py-1.5 text-sm font-medium text-[var(--on-accent)] hover:opacity-90 disabled:opacity-50"
        >
          {view.busy ? "Comparing..." : "Run"}
        </button>
        {view.hint && (
          <span className="text-xs text-[var(--fg-muted)]">{view.hint}</span>
        )}
      </div>

      {view.error && (
        <pre className="rounded-lg bg-[var(--bad)]/10 p-3 text-xs whitespace-pre-wrap text-[var(--bad)]">
          {view.error}
        </pre>
      )}

      {view.result && <CompareResult result={view.result} />}
    </div>
  );
}

function CompareResult({ result }: { result: CompareResponse }) {
  return (
    <div className="grid gap-2 lg:grid-cols-2">
      {[result.a, result.b].map((leg) => (
        <div
          key={leg.modelRowId}
          className="rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3"
        >
          <div className="flex items-baseline justify-between">
            <h4 className="text-sm font-semibold">{leg.label}</h4>
            <span className="text-xs text-[var(--fg-muted)]">
              {leg.latencyMs}ms · {leg.totalTokens.toLocaleString()} tok · $
              {leg.costUsd.toFixed(4)}
              {leg.estimated && " (est.)"}
            </span>
          </div>
          {leg.ok ? (
            <p className="mt-2 whitespace-pre-wrap text-sm text-[var(--fg)]">
              {leg.text}
            </p>
          ) : (
            <p className="mt-2 text-sm text-[var(--bad)]">{leg.error}</p>
          )}
        </div>
      ))}
    </div>
  );
}
