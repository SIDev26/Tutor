import { NextResponse } from "next/server";
import { readParent, attachChildCookie } from "@/server/auth";
import { beginSession } from "@/server/saigeRun";
import { signChildToken } from "@/lib/tokens";
import { prisma } from "@/server/db";
import { asString, readBody, wantsJson } from "@/server/http";

export const runtime = "nodejs";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const parent = await readParent();
  const { id } = await context.params;
  if (!parent) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const child = await prisma.child.findFirst({ where: { id, parentId: parent.sub } });
  if (!child) return NextResponse.json({ error: "Child not found." }, { status: 404 });
  const body = await readBody(request);
  const kind = asString(body.kind) === "DIAGNOSTIC" ? "DIAGNOSTIC" : "DAILY";
  const session = await beginSession(child.id, kind);
  const token = await signChildToken({
    childId: child.id,
    sessionId: session.id,
    parentId: parent.sub,
    nickname: child.nickname,
    grade: child.grade,
  });
  const response = wantsJson(request)
    ? NextResponse.json({ ok: true, redirect: "/child" })
    : NextResponse.redirect(new URL("/child", request.url), 303);
  return attachChildCookie(response, token);
}
