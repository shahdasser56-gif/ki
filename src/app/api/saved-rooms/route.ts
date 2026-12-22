import { NextResponse } from "next/server";
import { saveRoomSelection } from "@/db/seed";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let payload: { roomSlug?: string; productIds?: string[]; total?: number };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!payload.roomSlug || !Array.isArray(payload.productIds)) {
    return NextResponse.json(
      { error: "roomSlug and productIds are required" },
      { status: 400 },
    );
  }

  try {
    const rows = await saveRoomSelection(
      payload.roomSlug,
      payload.productIds,
      payload.total ?? 0,
    );
    return NextResponse.json({ ok: true, id: rows[0]?.id, persisted: true });
  } catch {
    return NextResponse.json({ ok: true, persisted: false });
  }
}
