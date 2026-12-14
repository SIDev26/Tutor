import { NextResponse } from "next/server";
import { readChild } from "@/server/auth";
import { playState, revealHint, submitAnswer } from "@/server/saigeRun";

export const runtime = "nodejs";

export async function GET() {
  const child = await readChild();
  if (!child) return NextResponse.json({ error: "No child session." }, { status: 401 });
  const state = await playState(child.childId);
  return NextResponse.json(state);
}

export async function POST(request: Request) {
  const child = await readChild();
  if (!child) return NextResponse.json({ error: "No child session." }, { status: 401 });
  const body = (await request.json()) as { intent?: string; attemptId?: string; choiceId?: string };
  try {
    if (body.intent === "hint" && body.attemptId) {
      return NextResponse.json(await revealHint(child.childId, body.attemptId));
    }
    if (body.attemptId && body.choiceId) {
      return NextResponse.json(await submitAnswer(child.childId, body.attemptId, body.choiceId));
    }
    return NextResponse.json({ error: "Choose an answer." }, { status: 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save that answer.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
