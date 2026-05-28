import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const where = status ? { status } : {};

  const plants = await prisma.plant.findMany({
    where,
    include: {
      _count: { select: { events: true } },
    },
  });

  return NextResponse.json(plants);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, variety, plantedAt, status, notes } = body;

  const plant = await prisma.plant.create({
    data: {
      name,
      variety,
      plantedAt: plantedAt ? new Date(plantedAt) : new Date(),
      status: status || "active",
      notes,
    },
  });

  return NextResponse.json(plant, { status: 201 });
}
