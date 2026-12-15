import { prisma } from "@/server/db";
import { asString, readBody, reply } from "@/server/http";
import { readParent } from "@/server/auth";
import { gradeSchema, interestSchema, minutesSchema, nicknameSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const parent = await readParent();
  if (!parent || parent.role === "ADMIN") {
    return reply(request, "/login", { error: "Sign in as a parent." }, 401);
  }
  const body = await readBody(request);
  const nickname = nicknameSchema.safeParse(asString(body.nickname));
  const grade = gradeSchema.safeParse(asString(body.grade));
  const interest = interestSchema.safeParse(asString(body.interest) || "sports");
  const minutes = minutesSchema.safeParse(asString(body.dailyMinutes) || "15");
  if (!nickname.success || !grade.success || !interest.success || !minutes.success) {
    return reply(
      request,
      "/parent/children/new?error=Use+a+first+name+or+nickname,+grade+2+through+5,+and+a+session+length.",
      { error: "Use a first name or nickname, grade 2 through 5, and a session length." },
      400,
    );
  }
  const child = await prisma.child.create({
    data: {
      parentId: parent.sub,
      nickname: nickname.data,
      grade: grade.data,
      interest: interest.data,
      dailyMinutes: minutes.data,
    },
  });
  const next = asString(body.next);
  const destination = next === "placement" ? `/parent/children/${child.id}?next=placement` : `/parent/children/${child.id}`;
  return reply(request, destination, { ok: true, childId: child.id });
}
