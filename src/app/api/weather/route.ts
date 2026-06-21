import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { fetchWeather, geocodeLocation } from "@/lib/weather";

function isValidDateRange(startDate?: string, endDate?: string) {
  if (!startDate && !endDate) return true;
  if (!startDate || !endDate) return false;

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return false;
  }

  return start <= end;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { location, startDate, endDate } = body;

    if (!location || typeof location !== "string") {
      return NextResponse.json(
        { error: "Location is required." },
        { status: 400 }
      );
    }

    if (!isValidDateRange(startDate, endDate)) {
      return NextResponse.json(
        {
          error:
            "Please enter a valid date range. Start date must be before end date.",
        },
        { status: 400 }
      );
    }

    const geo = await geocodeLocation(location);
    const weather = await fetchWeather(geo.latitude, geo.longitude);

    const savedRecord = await prisma.weatherRequest.create({
      data: {
        locationInput: location,
        resolvedName: geo.name,
        country: geo.country,
        latitude: geo.latitude,
        longitude: geo.longitude,
        startDate: startDate || null,
        endDate: endDate || null,
        currentTemp: weather.current.temperature_2m,
        weatherCode: weather.current.weather_code,
        windSpeed: weather.current.wind_speed_10m,
        forecastJson: JSON.stringify(weather.daily),
      },
    });

    return NextResponse.json({
      record: savedRecord,
      weather,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET() {
  const records = await prisma.weatherRequest.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(records);
}