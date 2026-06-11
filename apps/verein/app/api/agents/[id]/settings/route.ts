import { NextRequest, NextResponse } from "next/server";
import { updateAgent, type AgentConfig } from "@/lib/agents";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = (await req.json()) as Partial<AgentConfig>;

    // Only allow safe fields to be updated via API
    const allowedFields: (keyof AgentConfig)[] = [
      "autonomy_level",
      "budget_limit_eur",
      "n8n_workflow_id",
      "status",
    ];
    const patch: Partial<AgentConfig> = {};
    for (const field of allowedFields) {
      if (field in body) {
        (patch as Record<string, unknown>)[field] = body[field];
      }
    }

    const updated = updateAgent(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Agent nicht gefunden" }, { status: 404 });
    }
    return NextResponse.json({ agent: updated });
  } catch {
    return NextResponse.json({ error: "Fehler beim Speichern" }, { status: 500 });
  }
}
