"use client";

import { useEffect, useState } from "react";
import type { AgentConfig } from "@/lib/agents";

interface AgentWithStatus extends AgentConfig {
  computed_status: string;
}

const STATUS_DOT: Record<string, string> = {
  active: "bg-emerald-400",
  standby: "bg-yellow-400",
  frozen: "bg-red-400",
  error: "bg-red-600",
};

const STATUS_LABEL: Record<string, string> = {
  active: "Aktiv",
  standby: "Bereit",
  frozen: "Eingefroren",
  error: "Fehler",
};

const AUTONOMY_LABELS: Record<number, string> = {
  1: "Assistent — fragt bei jedem Schritt",
  2: "Co-Pilot — arbeitet autark, Freigabe vor Aktion",
  3: "Autonom — handelt selbstständig, protokolliert",
};

function AgentCard({ agent, onUpdate }: { agent: AgentWithStatus; onUpdate: () => void }) {
  const [autonomy, setAutonomy] = useState(agent.autonomy_level);
  const [budget, setBudget] = useState(agent.budget_limit_eur);
  const [triggering, setTriggering] = useState(false);
  const [triggerMsg, setTriggerMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const saveSettings = async () => {
    setSaving(true);
    await fetch(`/api/agents/${agent.id}/settings`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ autonomy_level: autonomy, budget_limit_eur: budget }),
    });
    setSaving(false);
    onUpdate();
  };

  const triggerWorkflow = async () => {
    if (!agent.n8n_workflow_id) return;
    setTriggering(true);
    setTriggerMsg(null);
    try {
      const r = await fetch(`/api/agents/${agent.id}/trigger`, { method: "POST" });
      const d = await r.json();
      setTriggerMsg(d.success ? "Workflow gestartet." : d.error ?? "Fehler");
    } catch {
      setTriggerMsg("n8n nicht erreichbar.");
    }
    setTriggering(false);
  };

  const hasChanged = autonomy !== agent.autonomy_level || budget !== agent.budget_limit_eur;

  return (
    <div className="bg-white rounded-lg border border-[#e5e0d8] p-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <span
            className={`mt-1 inline-block shrink-0 w-2.5 h-2.5 rounded-full ${
              STATUS_DOT[agent.computed_status] ?? STATUS_DOT.standby
            }`}
          />
          <div>
            <h3 className="font-sans text-base font-medium text-[#1a1a1a]">{agent.name}</h3>
            <p className="text-xs font-sans text-[#6b6b6b]">{agent.role}</p>
          </div>
        </div>
        <span className="text-xs font-sans text-[#6b6b6b] capitalize">
          {STATUS_LABEL[agent.computed_status] ?? agent.computed_status}
        </span>
      </div>

      <p className="text-sm font-sans text-[#6b6b6b] mb-5">{agent.description}</p>

      {/* Autonomy Slider */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-sans font-medium text-[#1a1a1a] uppercase tracking-wide">
            Autonomie-Level
          </label>
          <span className="text-xs font-sans text-[#1a3d4d] font-medium">Stufe {autonomy}</span>
        </div>
        <input
          type="range"
          min={1}
          max={3}
          step={1}
          value={autonomy}
          onChange={(e) => setAutonomy(Number(e.target.value) as 1 | 2 | 3)}
          className="w-full accent-[#1a3d4d]"
        />
        <p className="mt-1 text-xs font-sans text-[#6b6b6b]">
          {AUTONOMY_LABELS[autonomy]}
        </p>
      </div>

      {/* Budget Limit */}
      <div className="mb-5">
        <label className="block text-xs font-sans font-medium text-[#1a1a1a] uppercase tracking-wide mb-1.5">
          Budget-Limit (EUR)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-28 px-3 py-1.5 border border-[#d4d0c8] rounded-md text-sm font-sans text-[#1a1a1a] focus:outline-none focus:border-[#1a3d4d]"
          />
          <span className="text-xs font-sans text-[#6b6b6b]">
            {budget === 0 ? "kein Limit" : `Freigabe ab ${budget} EUR`}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-4 border-t border-[#e5e0d8]">
        <button
          onClick={saveSettings}
          disabled={!hasChanged || saving}
          className="px-3 py-1.5 bg-[#1a3d4d] text-white text-xs font-sans rounded-md hover:bg-[#2a5a70] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          {saving ? "Speichern..." : "Speichern"}
        </button>

        <button
          onClick={triggerWorkflow}
          disabled={!agent.n8n_workflow_id || triggering}
          title={!agent.n8n_workflow_id ? "Kein n8n-Workflow konfiguriert" : "Workflow triggern"}
          className="px-3 py-1.5 border border-[#d4d0c8] text-xs font-sans text-[#6b6b6b] rounded-md hover:border-[#1a3d4d] hover:text-[#1a3d4d] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          {triggering ? "Starte..." : "Workflow triggern"}
        </button>

        {!agent.n8n_workflow_id && (
          <span className="text-xs font-sans text-[#6b6b6b]">
            Workflow-ID in Einstellungen setzen
          </span>
        )}
      </div>

      {triggerMsg && (
        <p className="mt-2 text-xs font-sans text-[#1a3d4d]">{triggerMsg}</p>
      )}
    </div>
  );
}

export default function AgentsPage() {
  const [agents, setAgents] = useState<AgentWithStatus[]>([]);

  const load = () => {
    fetch("/api/agents")
      .then((r) => r.json())
      .then((d) => setAgents(d.agents ?? []));
  };

  useEffect(load, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-[#1a1a1a]">Agenten</h1>
        <p className="mt-1 text-sm font-sans text-[#6b6b6b]">
          {agents.length} Agenten konfiguriert — n8n-Workflows werden nach Setup aktiviert
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} onUpdate={load} />
        ))}
      </div>

      {agents.length === 0 && (
        <div className="bg-white rounded-lg border border-[#e5e0d8] px-5 py-12 text-center">
          <p className="text-sm font-sans text-[#6b6b6b]">Keine Agenten in config/agents.yaml gefunden.</p>
        </div>
      )}

      <div className="mt-6 p-4 bg-[#f5f3ee] rounded-lg border border-[#e5e0d8]">
        <p className="text-xs font-sans text-[#6b6b6b]">
          <span className="font-medium text-[#1a1a1a]">Hinweis:</span> Agent-Einstellungen werden direkt in{" "}
          <code className="font-mono text-[10px] bg-[#e5e0d8] px-1 py-0.5 rounded">config/agents.yaml</code> gespeichert.
          Workflow-IDs und YAML-Volltext in den{" "}
          <a href="/settings" className="text-[#1a3d4d] hover:underline">Einstellungen</a> bearbeiten.
        </p>
      </div>
    </div>
  );
}
