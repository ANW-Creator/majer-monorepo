import { NextRequest, NextResponse } from "next/server";
import { getPocketbase, type TaskModule, type TaskStatus } from "@/lib/pocketbase";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const module = searchParams.get("module") as TaskModule | null;
  const status = searchParams.get("status") as TaskStatus | null;

  try {
    const pb = getPocketbase();
    const filters: string[] = [];
    if (module) filters.push(`module="${module}"`);
    if (status) filters.push(`status="${status}"`);

    const records = await pb.collection("tasks").getFullList({
      filter: filters.join(" && ") || undefined,
      sort: "-priority,+created",
    });
    return NextResponse.json({ tasks: records });
  } catch {
    return NextResponse.json({ tasks: [], error: "Pocketbase nicht verbunden" });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const pb = getPocketbase();
    const record = await pb.collection("tasks").create({
      title: body.title,
      description: body.description ?? "",
      priority: body.priority ?? 3,
      status: "open",
      module: body.module ?? "verein",
      due_date: body.due_date ?? null,
    });
    return NextResponse.json({ task: record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Fehler beim Erstellen" }, { status: 500 });
  }
}
