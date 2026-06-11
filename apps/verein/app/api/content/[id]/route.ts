import { NextRequest, NextResponse } from "next/server";
import { getPocketbase } from "@/lib/pocketbase";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const pb = getPocketbase();
    const record = await pb.collection("content_items").update(id, body);
    return NextResponse.json({ item: record });
  } catch {
    return NextResponse.json({ error: "Fehler beim Aktualisieren" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const pb = getPocketbase();
    await pb.collection("content_items").delete(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Fehler beim Löschen" }, { status: 500 });
  }
}
