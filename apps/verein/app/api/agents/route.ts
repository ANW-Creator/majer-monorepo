import { NextResponse } from "next/server";
import { readAgents } from "@/lib/agents";
import { getPocketbase } from "@/lib/pocketbase";

const HEARTBEAT_THRESHOLD_MS = 5 * 60 * 1000; // 5 minutes

async function getLastHeartbeats(): Promise<Record<string, string | null>> {
  try {
    const pb = getPocketbase();
    const logs = await pb.collection("agent_logs").getFullList({
      filter: 'event="heartbeat"',
      sort: "-created",
    });
    const heartbeats: Record<string, string | null> = {};
    for (const log of logs) {
      const agentName = log.agent_name as string;
      if (!heartbeats[agentName]) {
        heartbeats[agentName] = log.created as string;
      }
    }
    return heartbeats;
  } catch {
    return {};
  }
}

export async function GET() {
  const agents = readAgents();
  const heartbeats = await getLastHeartbeats();

  const now = Date.now();
  const agentsWithStatus = agents.map((agent) => {
    const lastBeat = heartbeats[agent.id];
    let computedStatus = agent.status;
    if (lastBeat) {
      const elapsed = now - new Date(lastBeat).getTime();
      if (elapsed > HEARTBEAT_THRESHOLD_MS) computedStatus = "frozen";
    }
    return { ...agent, computed_status: computedStatus, last_heartbeat: lastBeat ?? null };
  });

  return NextResponse.json({ agents: agentsWithStatus });
}
