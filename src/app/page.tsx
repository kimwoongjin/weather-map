"use client";

import { useState, useCallback } from "react";
import WeatherSearch from "@/components/weather-search";
import WeatherCard from "@/components/weather-card";
import type { WeatherData } from "@/types/weather";

export default function Home() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  const handleWeatherData = useCallback((data: WeatherData) => {
    setWeatherData(data);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-start px-4 pt-24 pb-12">
      <div className="w-full max-w-md space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">
            🌤️ Weather Map
          </h1>
          <p className="text-muted-foreground">
            도시를 검색하여 현재 날씨를 확인하세요
          </p>
        </header>

        <WeatherSearch onWeatherData={handleWeatherData} />

        {weatherData && <WeatherCard data={weatherData} />}
      </div>
    </main>
  );
}
