import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function escapeCsv(value: unknown) {
  const text = String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") || "json";

  const records = await prisma.weatherRequest.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  if (format === "csv") {
    const headers = [
      "id",
      "locationInput",
      "resolvedName",
      "country",
      "latitude",
      "longitude",
      "currentTemp",
      "weatherCode",
      "windSpeed",
      "notes",
      "createdAt",
    ];

    const rows = records.map((record) =>
      headers.map((header) => escapeCsv((record as any)[header])).join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");

    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=weather-history.csv",
      },
    });
  }

  return NextResponse.json(records);
}