import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const plantId = searchParams.get("plantId");
  const type = searchParams.get("type");

  const where: Record<string, string> = {};
  if (plantId) where.plantId = plantId;
  if (type) where.type = type;

  const events = await prisma.event.findMany({
    where,
    include: { images: true },
    orderBy: { occurredAt: "desc" },
  });

  return NextResponse.json(events);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { plantId, type, description, occurredAt } = body;

  const event = await prisma.event.create({
    data: {
      plantId,
      type,
      description,
      occurredAt: occurredAt ? new Date(occurredAt) : new Date(),
    },
  });

  return NextResponse.json(event, { status: 201 });
}
