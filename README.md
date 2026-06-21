# WeatherWise AI

WeatherWise AI is a full-stack weather application that I built for the PM Accelerator AI Engineer Intern Technical Assessment.

The goal of this project was to build a weather app where users can enter a location, get real-time weather data from an external API, and store/retrieve previous weather searches from a database. I also added extra features like current location weather, a 5-day forecast, CSV/JSON export, map display, and smart weather advice to make the app more useful from a real user perspective.

---

## About the Project

This app allows users to search for weather by entering a city or location. The app then validates the location, fetches real weather data, displays the current weather and 5-day forecast, and saves the search result in a local database.

I completed both the frontend and backend parts of the assessment, so the project demonstrates:

* Frontend UI development
* Backend API routes
* Database persistence
* CRUD functionality
* External API integration
* Error handling
* Data export

---

## About PM Accelerator

PM Accelerator is a global product management and AI education community focused on helping aspiring builders, product managers, engineers, and founders develop real-world skills through mentorship, hands-on projects, cross-functional collaboration, and career development programs.

---

## Features

### Weather Search

Users can enter a city or location and get current weather information such as:

* Current temperature
* Wind speed
* Weather condition icon
* Latitude and longitude
* 5-day forecast

### Current Location Weather

Users can click the **Use My Location** button to allow the browser to detect their current GPS location. The app then fetches weather data for that location.

### 5-Day Forecast

The app displays a 5-day forecast using real weather data from the Open-Meteo API. Each forecast card shows:

* Date
* Weather icon
* Maximum temperature
* Minimum temperature

### Smart Weather Advice

I added a smart advice section to make the app more helpful. Instead of only showing raw weather data, the app gives simple recommendations based on the weather conditions.

For example:

* If it is very hot, it recommends carrying water and avoiding long outdoor exposure.
* If rain is likely, it recommends carrying an umbrella.
* If wind speed is high, it warns users to be careful with cycling, umbrellas, and outdoor plans.
* If there is a thunderstorm risk, it recommends avoiding open areas.

### Search History

Every successful weather search is saved in the database. Users can view previous searches in the search history section.

### CRUD Functionality

The app supports full CRUD functionality:

| Operation | Description                                                       |
| --------- | ----------------------------------------------------------------- |
| Create    | A new weather record is created when the user searches a location |
| Read      | Saved weather records are displayed in the search history         |
| Update    | Users can edit notes for a saved weather record                   |
| Delete    | Users can delete saved weather records                            |

### Date Range Support

Users can enter a start date and end date with their weather search. The backend validates the date range before saving the record.

If the start date is after the end date, the app shows an error message.

### Export Data

Users can export saved weather records in:

* CSV format
* JSON format

### Map Integration

The app displays an embedded map for the selected location using the saved latitude and longitude.

---

## Tech Stack

* Next.js
* React
* TypeScript
* Tailwind CSS
* Prisma ORM
* SQLite
* Open-Meteo Weather API
* Open-Meteo Geocoding API
* OpenStreetMap

---

## APIs Used

### Open-Meteo Geocoding API

Used to convert location names such as `Lahore`, `London`, or `Manchester` into latitude and longitude coordinates.

### Open-Meteo Weather API

Used to fetch real-time weather data and 5-day forecast data.

### OpenStreetMap

Used to display the selected location on a map.

---

## Project Structure

```text
weatherwise-ai/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── export/
│   │   │   │   └── route.ts
│   │   │   └── weather/
│   │   │       ├── route.ts
│   │   │       └── [id]/
│   │   │           └── route.ts
│   │   └── page.tsx
│   └── lib/
│       ├── prisma.ts
│       └── weather.ts
├── .env
├── package.json
└── README.md
```

---

## How to Run the Project Locally

### 1. Clone the repository

```bash
git clone <your-repository-link>
cd weatherwise-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up the environment variable

Create a `.env` file in the root of the project and add:

```env
DATABASE_URL="file:./dev.db"
```

### 4. Run Prisma migration

```bash
npx prisma migrate dev
```

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Start the development server

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

---

## Main API Routes

### Create and Save Weather Search

```http
POST /api/weather
```

Example request body:

```json
{
  "location": "Lahore",
  "startDate": "2026-06-21",
  "endDate": "2026-06-25"
}
```

This route validates the location, validates the date range, fetches weather data, saves the result to the database, and returns the weather response.

---

### Read Saved Weather Records

```http
GET /api/weather
```

Returns all saved weather records from the database.

---

### Update Weather Record

```http
PUT /api/weather/:id
```

Example request body:

```json
{
  "notes": "Check weather before travelling"
}
```

This route updates the notes for a saved weather record.

---

### Delete Weather Record

```http
DELETE /api/weather/:id
```

Deletes a saved weather record from the database.

---

### Export Records as JSON

```http
GET /api/export?format=json
```

Returns saved weather records in JSON format.

---

### Export Records as CSV

```http
GET /api/export?format=csv
```

Downloads saved weather records as a CSV file.

---

## Error Handling

The app includes error handling for:

* Empty location input
* Invalid location
* Invalid date range
* Weather API request failure
* Browser geolocation not supported
* Location permission denied

---

## What I Focused On

I tried to make the app more than just a basic weather search tool. I focused on showing full-stack development skills by connecting the frontend, backend, database, and external APIs together in one working application.

I also added features that would be useful for real users, such as current location weather, smart weather advice, export functionality, and map integration.

---

## Author

**Syed Muhammad Abdullah**

Built for the **PM Accelerator AI Engineer Intern Technical Assessment**.
