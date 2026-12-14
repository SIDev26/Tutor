import { NextResponse } from "next/server";
import { readChild } from "@/server/auth";
import { LearningError, retrySameItem } from "@/server/learning";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const child = await readChild();
  if (!child) return NextResponse.json({ error: "No child session." }, { status: 401 });
  const body = (await request.json()) as { attemptId?: string; reason?: string };
  if (!body.attemptId) {
    return NextResponse.json({ error: "Missing the problem to try again." }, { status: 400 });
  }
  const reason = body.reason === "retry" ? "retry" : "calm";
  try {
    await retrySameItem(child.sessionId, body.attemptId, reason);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof LearningError ? error.message : "Could not try that problem again.";
    const status = error instanceof LearningError ? error.status : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
