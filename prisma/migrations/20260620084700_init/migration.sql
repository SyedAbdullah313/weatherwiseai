-- CreateTable
CREATE TABLE "WeatherRequest" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "locationInput" TEXT NOT NULL,
    "resolvedName" TEXT NOT NULL,
    "country" TEXT,
    "latitude" REAL NOT NULL,
    "longitude" REAL NOT NULL,
    "startDate" TEXT,
    "endDate" TEXT,
    "currentTemp" REAL,
    "weatherCode" INTEGER,
    "windSpeed" REAL,
    "forecastJson" TEXT NOT NULL,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
