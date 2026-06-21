import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(
  request: NextRequest,
  { params }: Params
) {
  try {
    const body = await request.json();
    const { notes } = body;

    const { id } = await params;

    const updated = await prisma.weatherRequest.update({
      where: {
        id: Number(id),
      },
      data: {
        notes,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update record" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    await prisma.weatherRequest.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      message: "Record deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete record" },
      { status: 500 }
    );
  }
}