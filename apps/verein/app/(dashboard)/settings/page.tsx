"use client";

import { useEffect, useState } from "react";
import type { AgentConfig } from "@/lib/agents";

interface AgentWithStatus extends AgentConfig {
  computed_status: string;
}

const AUTONOMY_LABELS: Record<number, string> = {
  1: "Assistent",
  2: "Co-Pilot",
  3: "Autonom",
};

export default function SettingsPage() {
  const [agents, setAgents] = useState<AgentWithStatus[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [workflowInputs, setWorkflowInputs] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);

  const load = () => {
    fetch("/api/agents")
      .then((r) => r.json())
      .then((d: { agents: AgentWithStatus[] }) => {
        setAgents(d.agents ?? []);
        const inputs: Record<string, string> = {};
        for (const a of d.agents ?? []) {
          inputs[a.id] = a.n8n_workflow_id ?? "";
        }
        setWorkflowInputs(inputs);
      });
  };

  useEffect(load, []);

  const saveWorkflowId = async (id: string) => {
    setSaving(id);
    await fetch(`/api/agents/${id}/settings`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ n8n_workflow_id: workflowInputs[id] }),
    });
    setSaving(null);
    setSaved(id);
    setTimeout(() => setSaved(null), 2000);
    setEditingId(null);
    load();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-[#1a1a1a]">Einstellungen</h1>
        <p className="mt-1 text-sm font-sans text-[#6b6b6b]">
          Agent-Konfiguration — Workflow-IDs, Modelle, Autonomie
        </p>
      </div>

      {/* Agent Configuration Table */}
      <div className="bg-white rounded-lg border border-[#e5e0d8] overflow-hidden mb-6">
        <div className="px-5 py-4 border-b border-[#e5e0d8]">
          <h2 className="font-sans text-sm font-medium text-[#1a1a1a] uppercase tracking-wide">
            Agenten-Konfiguration
          </h2>
          <p className="text-xs font-sans text-[#6b6b6b] mt-1">
            Einstellungen werden in{" "}
            <code className="font-mono text-[10px] bg-[#f5f3ee] px-1 py-0.5 rounded">
              config/agents.yaml
            </code>{" "}
            gespeichert
          </p>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-[#e5e0d8]">
              <th className="px-5 py-3 text-left text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">Agent</th>
              <th className="px-5 py-3 text-left text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">Autonomie</th>
              <th className="px-5 py-3 text-left text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">Budget-Limit</th>
              <th className="px-5 py-3 text-left text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">Modell</th>
              <th className="px-5 py-3 text-left text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">n8n Workflow-ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5e0d8]">
            {agents.map((agent) => (
              <tr key={agent.id} className="hover:bg-[#fafaf8] transition-colors">
                <td className="px-5 py-3">
                  <p className="text-sm font-sans font-medium text-[#1a1a1a]">{agent.name}</p>
                  <p className="text-xs font-sans text-[#6b6b6b]">{agent.role}</p>
                </td>
                <td className="px-5 py-3">
                  <span className="text-sm font-sans text-[#1a1a1a]">
                    Stufe {agent.autonomy_level} — {AUTONOMY_LABELS[agent.autonomy_level]}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className="text-sm font-sans text-[#1a1a1a]">
                    {agent.budget_limit_eur === 0 ? "kein Limit" : `${agent.budget_limit_eur} EUR`}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <code className="text-xs font-mono text-[#6b6b6b]">{agent.model}</code>
                </td>
                <td className="px-5 py-3">
                  {editingId === agent.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={workflowInputs[agent.id] ?? ""}
                        onChange={(e) =>
                          setWorkflowInputs({ ...workflowInputs, [agent.id]: e.target.value })
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveWorkflowId(agent.id);
                          if (e.key === "Escape") setEditingId(null);
                        }}
                        autoFocus
                        placeholder="webhook-uuid"
                        className="flex-1 px-2 py-1 border border-[#1a3d4d] rounded text-xs font-mono text-[#1a1a1a] focus:outline-none"
                      />
                      <button
                        onClick={() => saveWorkflowId(agent.id)}
                        disabled={saving === agent.id}
                        className="text-xs font-sans text-[#1a3d4d] hover:underline"
                      >
                        {saving === agent.id ? "..." : "OK"}
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="text-xs font-sans text-[#6b6b6b] hover:underline"
                      >
                        Abbrechen
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-mono text-[#6b6b6b]">
                        {agent.n8n_workflow_id || "— nicht gesetzt"}
                      </code>
                      {saved === agent.id && (
                        <span className="text-xs font-sans text-emerald-600">Gespeichert</span>
                      )}
                      <button
                        onClick={() => setEditingId(agent.id)}
                        className="ml-1 text-xs font-sans text-[#1a3d4d] hover:underline"
                      >
                        Bearbeiten
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* System Info */}
      <div className="bg-white rounded-lg border border-[#e5e0d8] p-5">
        <h2 className="font-sans text-sm font-medium text-[#1a1a1a] uppercase tracking-wide mb-4">
          System-Informationen
        </h2>
        <dl className="space-y-3">
          {[
            { label: "Deployment", value: "Lokal (localhost:3001)" },
            { label: "Domain", value: "majer-bildung.de" },
            { label: "E-Mail Vorstand", value: "vorstand@majer-bildung.de" },
            { label: "E-Mail Schatzmeister", value: "schatzmeister@majer-bildung.de" },
            { label: "Pocketbase", value: process.env.NEXT_PUBLIC_PB_URL ?? "http://localhost:8090 (Standard)" },
            { label: "n8n", value: "http://localhost:5678 (Standard)" },
            { label: "Config-Datei", value: "config/agents.yaml" },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between items-start gap-4">
              <dt className="text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide shrink-0">
                {label}
              </dt>
              <dd className="text-sm font-sans text-[#1a1a1a] text-right">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
