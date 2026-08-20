import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { appointmentSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = appointmentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid appointment details", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { patientName, patientEmail, patientPhone, doctorId, appointmentDate, message } = parsed.data;

  try {
    const appointment = await prisma.appointment.create({
      data: {
        patientName,
        patientEmail,
        patientPhone,
        doctorId,
        appointmentDate: new Date(appointmentDate),
        message: message || undefined,
      },
    });
    return NextResponse.json({ appointment }, { status: 201 });
  } catch (error) {
    console.error("Failed to create appointment", error);
    return NextResponse.json(
      { error: "Could not save the appointment. Please try again or call us directly." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const appointments = await prisma.appointment.findMany({
    include: { doctor: true },
    orderBy: { appointmentDate: "desc" },
  });
  return NextResponse.json({ appointments });
}
