import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const event = await prisma.event.findUnique({
    where: { id },
    include: { images: true },
  });

  if (!event) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  }

  return NextResponse.json(event);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { type, description, occurredAt } = body;

  const event = await prisma.event.update({
    where: { id },
    data: {
      ...(type !== undefined && { type }),
      ...(description !== undefined && { description }),
      ...(occurredAt !== undefined && { occurredAt: new Date(occurredAt) }),
    },
  });

  return NextResponse.json(event);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.event.delete({ where: { id } });

  return NextResponse.json({ message: "Event deleted" });
}
