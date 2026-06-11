import { NextRequest, NextResponse } from "next/server";
import { readAgents } from "@/lib/agents";
import { getPocketbase } from "@/lib/pocketbase";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const agents = readAgents();
  const agent = agents.find((a) => a.id === id);

  if (!agent) {
    return NextResponse.json({ error: "Agent nicht gefunden" }, { status: 404 });
  }

  if (!agent.n8n_workflow_id) {
    return NextResponse.json(
      { error: "Kein n8n-Workflow konfiguriert — bitte Workflow-ID in Einstellungen setzen" },
      { status: 400 }
    );
  }

  const N8N_URL = process.env.N8N_URL ?? "http://localhost:5678";

  try {
    const body = await req.json().catch(() => ({}));
    const response = await fetch(
      `${N8N_URL}/webhook/${agent.n8n_workflow_id}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent_id: id, ...body }),
      }
    );

    // Log the trigger in Pocketbase
    try {
      const pb = getPocketbase();
      await pb.collection("agent_logs").create({
        agent_name: id,
        event: "trigger",
        status: response.ok ? "success" : "error",
        message: `Workflow ${agent.n8n_workflow_id} ausgelöst (HTTP ${response.status})`,
      });
    } catch {
      // PB logging failure does not block the response
    }

    return NextResponse.json({
      success: response.ok,
      status: response.status,
    });
  } catch {
    return NextResponse.json(
      { error: "n8n nicht erreichbar — läuft der Dienst?" },
      { status: 503 }
    );
  }
}
