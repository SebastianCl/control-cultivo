import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const plant = await prisma.plant.findUnique({
    where: { id },
    include: {
      events: {
        include: { images: true },
        orderBy: { occurredAt: "desc" },
      },
    },
  });

  if (!plant) {
    return NextResponse.json({ error: "Plant not found" }, { status: 404 });
  }

  return NextResponse.json(plant);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { name, variety, plantedAt, status, notes } = body;

  const plant = await prisma.plant.update({
    where: { id },
    data: {
      ...(name !== undefined && { name }),
      ...(variety !== undefined && { variety }),
      ...(plantedAt !== undefined && { plantedAt: new Date(plantedAt) }),
      ...(status !== undefined && { status }),
      ...(notes !== undefined && { notes }),
    },
  });

  return NextResponse.json(plant);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.plant.delete({ where: { id } });

  return NextResponse.json({ message: "Plant deleted" });
}
