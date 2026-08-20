import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enquirySchema } from "@/lib/schemas";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = enquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form for errors", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const enquiry = await prisma.enquiry.create({ data: parsed.data });
    return NextResponse.json({ enquiry }, { status: 201 });
  } catch (error) {
    console.error("Failed to save enquiry", error);
    return NextResponse.json({ error: "Could not submit your enquiry. Please try again." }, { status: 500 });
  }
}
