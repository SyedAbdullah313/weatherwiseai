"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [weatherData, setWeatherData] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);

  async function loadHistory() {
    const response = await fetch("/api/weather");
    const data = await response.json();
    setHistory(data);
  }

  useEffect(() => {
    loadHistory();
  }, []);

  function getWeatherIcon(code?: number) {
    if (code === 0) return "☀️";
    if (code === 1) return "🌤️";
    if (code === 2) return "⛅";
    if (code === 3) return "☁️";
    if ([45, 48].includes(code ?? -1)) return "🌫️";
    if ([51, 53, 55].includes(code ?? -1)) return "🌦️";
    if ([61, 63, 65].includes(code ?? -1)) return "🌧️";
    if ([71, 73, 75].includes(code ?? -1)) return "❄️";
    if ([95, 96, 99].includes(code ?? -1)) return "⛈️";
    return "🌍";
  }
  function getWeatherAdvice(record: any) {
  const temp = record.currentTemp;
  const wind = record.windSpeed;
  const code = record.weatherCode;

  const advice: string[] = [];

  if (temp >= 35) {
    advice.push("Very hot weather: carry water and avoid long outdoor exposure.");
    advice.push("Use sunscreen and try to stay indoors during peak afternoon hours.");
  } else if (temp <= 5) {
    advice.push("Cold conditions: wear warm layers before going outside.");
  } else {
    advice.push("Temperature looks manageable for normal outdoor activity.");
  }

  if ([51, 53, 55, 61, 63, 65].includes(code)) {
    advice.push("Rain is likely: carry an umbrella and expect possible travel delays.");
  }

  if ([71, 73, 75].includes(code)) {
    advice.push("Snow conditions: check road and transport updates before travelling.");
  }

  if ([95, 96, 99].includes(code)) {
    advice.push("Thunderstorm risk: avoid open areas and check alerts before going out.");
  }

  if (wind >= 30) {
    advice.push("Wind speed is high: be careful with cycling, umbrellas, and outdoor plans.");
  }

  return advice;
}
  function getDateRangeText(record: any) {
    if (!record.startDate && !record.endDate) {
      return "No date range selected";
    }

    return `${record.startDate} to ${record.endDate}`;
  }

  async function handleSearch(event: React.FormEvent) {
    event.preventDefault();

    if (!location.trim()) {
      setError("Please enter a city or use your current location.");
      return;
    }

    setLoading(true);
    setError("");
    setWeatherData(null);

    try {
      const response = await fetch("/api/weather", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          location,
          startDate,
          endDate,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setWeatherData(data);
      await loadHistory();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  }

  async function handleCurrentLocation() {
    setError("");
    setGpsLoading(true);

    if (!navigator.geolocation) {
      setError("Your browser does not support location access.");
      setGpsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const coordinates = `${position.coords.latitude},${position.coords.longitude}`;

          const response = await fetch("/api/weather", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              location: coordinates,
              startDate,
              endDate,
            }),
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(
              data.error || "Failed to fetch current location weather."
            );
          }

          setLocation(coordinates);
          setWeatherData(data);
          await loadHistory();
        } catch (err) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to fetch current location weather."
          );
        } finally {
          setGpsLoading(false);
        }
      },
      () => {
        setError("Location permission denied.");
        setGpsLoading(false);
      }
    );
  }

  async function updateRecordNotes(record: any) {
    const notes = prompt(
      "Enter notes for this weather search:",
      record.notes || ""
    );

    if (notes === null) return;

    await fetch(`/api/weather/${record.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ notes }),
    });

    await loadHistory();

    if (weatherData?.record?.id === record.id) {
      setWeatherData({
        ...weatherData,
        record: {
          ...weatherData.record,
          notes,
        },
      });
    }
  }

  async function deleteRecord(id: number) {
    await fetch(`/api/weather/${id}`, {
      method: "DELETE",
    });

    await loadHistory();

    if (weatherData?.record?.id === id) {
      setWeatherData(null);
    }
  }

  function viewHistoryRecord(record: any) {
    setWeatherData({
      record,
      weather: {
        daily: JSON.parse(record.forecastJson),
      },
    });
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-8">
      <section className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
            AI Engineer Intern Technical Assessment
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            WeatherWise AI
          </h1>

          <p className="mt-3 max-w-3xl text-slate-300">
            Search a location, select a date range, use your current GPS
            location, view real-time weather, check a 5-day forecast, export
            saved records, view locations on a map, and manage weather history
            with full CRUD functionality.
          </p>

          <p className="mt-3 max-w-3xl text-sm text-slate-400">
            Built by Syed Muhammad Abdullah as part of the PM Accelerator AI
            Engineer Internship Assessment. PM Accelerator is a global product
            management and AI education community focused on helping aspiring
            builders, product managers, engineers, and founders develop
            real-world skills through mentorship, hands-on projects,
            cross-functional collaboration, and career development programs.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="mt-6 grid gap-3 rounded-3xl bg-slate-900 p-4 lg:grid-cols-[1.4fr_auto_auto_auto_auto_auto_auto]"
        >
          <input
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
            placeholder="Enter city e.g. Manchester, Lahore, London"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          />

          <input
            type="date"
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
          />

          <input
            type="date"
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
          />

          <button
            disabled={loading}
            className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Get Weather"}
          </button>

          <button
            type="button"
            onClick={handleCurrentLocation}
            disabled={gpsLoading}
            className="rounded-xl border border-cyan-400 px-5 py-3 font-semibold text-cyan-300 disabled:opacity-50"
          >
            {gpsLoading ? "Detecting..." : "📍 Use My Location"}
          </button>

          <a
            href="/api/export?format=csv"
            className="rounded-xl border border-slate-600 px-5 py-3 text-center font-semibold text-slate-200 hover:border-cyan-400 hover:text-cyan-300"
          >
            Export CSV
          </a>

          <a
            href="/api/export?format=json"
            className="rounded-xl border border-slate-600 px-5 py-3 text-center font-semibold text-slate-200 hover:border-cyan-400 hover:text-cyan-300"
          >
            Export JSON
          </a>
        </form>

        {error && (
          <div className="mt-6 rounded-xl border border-red-500 bg-red-950 p-4 text-red-100">
            {error}
          </div>
        )}

        {weatherData && (
          <div className="mt-8 rounded-3xl bg-slate-900 p-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div>
                <h2 className="text-2xl font-bold md:text-3xl">
                  {getWeatherIcon(weatherData.record.weatherCode)}{" "}
                  {weatherData.record.resolvedName},{" "}
                  {weatherData.record.country}
                </h2>

                <p className="mt-4 text-5xl font-bold md:text-6xl">
                  {weatherData.record.currentTemp}°C
                </p>

                <p className="mt-2 text-slate-300">
                  Wind Speed: {weatherData.record.windSpeed} km/h
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Date Range: {getDateRangeText(weatherData.record)}
                </p>
              </div>
            <div className="mt-5 rounded-2xl border border-cyan-900 bg-slate-800 p-4">
              <h3 className="font-bold text-cyan-300">Smart Weather Advice</h3>

              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
                {getWeatherAdvice(weatherData.record).map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4 text-sm text-slate-300">
                <p>Latitude: {weatherData.record.latitude}</p>
                <p>Longitude: {weatherData.record.longitude}</p>
              </div>
            </div>

            {weatherData.record.notes && (
              <p className="mt-5 rounded-xl bg-slate-800 p-3 text-cyan-300">
                Note: {weatherData.record.notes}
              </p>
            )}

            <div className="mt-8">
              <h3 className="text-xl font-bold">5-Day Forecast</h3>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {weatherData.weather.daily.time.map(
                  (day: string, index: number) => (
                    <div
                      key={day}
                      className="rounded-xl border border-slate-700 bg-slate-800 p-4"
                    >
                      <p className="font-semibold">
                        {getWeatherIcon(
                          weatherData.weather.daily.weather_code[index]
                        )}{" "}
                        {day}
                      </p>

                      <p className="mt-3 text-sm text-slate-300">
                        Max:{" "}
                        {weatherData.weather.daily.temperature_2m_max[index]}°C
                      </p>

                      <p className="text-sm text-slate-300">
                        Min:{" "}
                        {weatherData.weather.daily.temperature_2m_min[index]}°C
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-bold">Location Map</h3>

              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-700">
                <iframe
                  title="Location map"
                  className="h-80 w-full"
                  loading="lazy"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                    weatherData.record.longitude - 0.05
                  }%2C${weatherData.record.latitude - 0.05}%2C${
                    weatherData.record.longitude + 0.05
                  }%2C${
                    weatherData.record.latitude + 0.05
                  }&layer=mapnik&marker=${weatherData.record.latitude}%2C${
                    weatherData.record.longitude
                  }`}
                />
              </div>

              <a
                href={`https://www.openstreetmap.org/?mlat=${weatherData.record.latitude}&mlon=${weatherData.record.longitude}#map=12/${weatherData.record.latitude}/${weatherData.record.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-cyan-300 hover:underline"
              >
                Open full map
              </a>
            </div>
          </div>
        )}

        <div className="mt-8 rounded-3xl bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Search History</h2>

          {history.length === 0 ? (
            <p className="mt-4 text-slate-400">No searches saved yet.</p>
          ) : (
            <div className="mt-4 grid gap-3">
              {history.map((record) => (
                <div
                  key={record.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-slate-700 bg-slate-800 p-4 md:flex-row md:items-center"
                >
                  <div>
                    <p className="font-semibold">
                      {getWeatherIcon(record.weatherCode)} {record.resolvedName},{" "}
                      {record.country}
                    </p>

                    <p className="text-sm text-slate-400">
                      {record.currentTemp}°C | Wind {record.windSpeed} km/h
                    </p>

                    <p className="text-sm text-slate-500">
                      Date Range: {getDateRangeText(record)}
                    </p>

                    {record.notes && (
                      <p className="mt-1 text-sm text-cyan-300">
                        Note: {record.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => viewHistoryRecord(record)}
                      className="rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950"
                    >
                      View
                    </button>

                    <button
                      onClick={() => updateRecordNotes(record)}
                      className="rounded-lg border border-slate-500 px-4 py-2 font-semibold text-slate-200"
                    >
                      Edit Note
                    </button>

                    <button
                      onClick={() => deleteRecord(record.id)}
                      className="rounded-lg border border-red-500 px-4 py-2 font-semibold text-red-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <footer className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          WeatherWise AI • Built by Syed Muhammad Abdullah • PM Accelerator AI
          Engineer Internship Assessment 2026
        </footer>
      </section>
    </main>
  );
}