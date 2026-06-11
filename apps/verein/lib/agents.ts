import fs from "fs";
import path from "path";
import yaml from "js-yaml";

const AGENTS_CONFIG_PATH = path.join(
  process.cwd(),
  "config",
  "agents.yaml"
);

export interface AgentConfig {
  id: string;
  name: string;
  role: string;
  description: string;
  autonomy_level: 1 | 2 | 3;
  model: string;
  budget_limit_eur: number;
  n8n_workflow_id: string;
  status: "standby" | "active" | "frozen" | "error";
  last_heartbeat: string | null;
}

interface AgentsFile {
  agents: AgentConfig[];
}

export function readAgents(): AgentConfig[] {
  try {
    const content = fs.readFileSync(AGENTS_CONFIG_PATH, "utf-8");
    const parsed = yaml.load(content) as AgentsFile;
    return parsed.agents ?? [];
  } catch {
    return [];
  }
}

export function writeAgents(agents: AgentConfig[]): void {
  const content = yaml.dump({ agents }, { lineWidth: 120 });
  fs.writeFileSync(AGENTS_CONFIG_PATH, content, "utf-8");
}

export function updateAgent(
  id: string,
  patch: Partial<AgentConfig>
): AgentConfig | null {
  const agents = readAgents();
  const index = agents.findIndex((a) => a.id === id);
  if (index === -1) return null;
  agents[index] = { ...agents[index], ...patch };
  writeAgents(agents);
  return agents[index];
}

export function AUTONOMY_LABEL(level: 1 | 2 | 3): string {
  const labels: Record<number, string> = {
    1: "Assistent — fragt bei jedem Schritt",
    2: "Co-Pilot — arbeitet autark, Freigabe vor Aktion",
    3: "Autonom — handelt selbstständig, protokolliert",
  };
  return labels[level] ?? "Unbekannt";
}
