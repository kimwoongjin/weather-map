"use client";

import { useState, useCallback } from "react";
import { Sun, Moon, Star } from "lucide-react";
import WeatherSearch from "@/components/weather-search";
import WeatherCard from "@/components/weather-card";
import FavoriteCard from "@/components/favorite-card";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { useFavorites } from "@/hooks/use-favorites";
import type { WeatherData } from "@/types/weather";

export default function Home() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [externalSearch, setExternalSearch] = useState<{
    city: string;
    ts: number;
  } | null>(null);
  const { theme, toggleTheme, mounted: themeMounted } = useTheme();
  const { favorites, isFavorite, toggleFavorite, removeFavorite, mounted: favMounted } =
    useFavorites();

  const handleWeatherData = useCallback((data: WeatherData) => {
    setWeatherData(data);
  }, []);

  const handleFavoriteClick = useCallback((data: WeatherData) => {
    setExternalSearch({ city: data.cityName, ts: Date.now() });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-start px-4 pt-24 pb-12">
      <div className="w-full max-w-md space-y-8">
        {/* 헤더: 타이틀 + 다크모드 토글 */}
        <header className="text-center space-y-2 relative">
          {/* 다크모드 토글 버튼 */}
          {themeMounted && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"}
              className="absolute right-0 top-0 h-9 w-9"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-yellow-400" />
              ) : (
                <Moon className="h-5 w-5 text-slate-600" />
              )}
            </Button>
          )}

          <h1 className="text-4xl font-bold tracking-tight">
            🌤️ Weather Map
          </h1>
          <p className="text-muted-foreground">
            도시를 검색하여 현재 날씨를 확인하세요
          </p>
        </header>

        {/* 검색 */}
        <WeatherSearch onWeatherData={handleWeatherData} externalSearch={externalSearch} />

        {/* 검색 결과 카드 (즐겨찾기 토글 포함) */}
        {weatherData && (
          <WeatherCard
            data={weatherData}
            isFavorite={isFavorite(weatherData.cityName)}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {/* 즐겨찾기 섹션 */}
        {favMounted && favorites.length > 0 && (
          <section className="space-y-3 pt-2">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                즐겨찾기 ({favorites.length})
              </h2>
            </div>
            <div className="space-y-2">
              {favorites.map((fav) => (
                <FavoriteCard
                  key={fav.cityName}
                  data={fav}
                  onClick={handleFavoriteClick}
                  onRemove={removeFavorite}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
