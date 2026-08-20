import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { doctorSchema } from "@/lib/adminSchemas";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = doctorSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid doctor details" }, { status: 400 });
  }

  const doctor = await prisma.doctor.update({ where: { id: params.id }, data: parsed.data });
  return NextResponse.json({ doctor });
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.doctor.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
