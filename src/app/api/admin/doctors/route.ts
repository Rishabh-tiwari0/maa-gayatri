import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { doctorSchema } from "@/lib/adminSchemas";

async function requireSession() {
  const session = await getServerSession(authOptions);
  return session;
}

export async function GET() {
  const session = await requireSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const doctors = await prisma.doctor.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ doctors });
}

export async function POST(request: Request) {
  const session = await requireSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = doctorSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid doctor details" }, { status: 400 });
  }

  const doctor = await prisma.doctor.create({ data: parsed.data });
  return NextResponse.json({ doctor }, { status: 201 });
}
