const JARVIS = process.env.JARVIS_URL ?? "http://localhost:8000";

export interface SchedulerJob {
  id: string;
  trigger: string;
  next_run: string | null;
}

export interface JarvisHealthCheck {
  status: "pass" | "warn" | "fail" | "unknown";
  checks: Record<string, string | number>;
  ts: string | null;
}

export interface JarvisState {
  server: "online" | "offline";
  model: string;
  conversation_turns: number;
  sse_clients: number;
  health: JarvisHealthCheck;
  scheduler_jobs: SchedulerJob[];
  yt_agent: { url: string };
}

export async function fetchJarvisState(): Promise<JarvisState | null> {
  try {
    const res = await fetch(`${JARVIS}/api/state`, {
      next: { revalidate: 5 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
