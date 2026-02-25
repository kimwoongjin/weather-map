"use client";

import { useState, useEffect, useCallback } from "react";
import type { WeatherData } from "@/types/weather";

const FAVORITES_KEY = "weather-map-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<WeatherData[]>([]);
  const [mounted, setMounted] = useState(false);

  // localStorage에서 초기 즐겨찾기 불러오기
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored) as WeatherData[]);
      }
    } catch {
      // localStorage 접근 실패 시 무시
    }
    setMounted(true);
  }, []);

  // favorites 변경 시 localStorage에 저장
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // localStorage 접근 실패 시 무시
    }
  }, [favorites, mounted]);

  const addFavorite = useCallback((data: WeatherData) => {
    setFavorites((prev) => {
      // 이미 등록된 도시면 무시
      if (prev.some((f) => f.cityName === data.cityName)) return prev;
      return [...prev, data];
    });
  }, []);

  const removeFavorite = useCallback((cityName: string) => {
    setFavorites((prev) => prev.filter((f) => f.cityName !== cityName));
  }, []);

  const isFavorite = useCallback(
    (cityName: string) => favorites.some((f) => f.cityName === cityName),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (data: WeatherData) => {
      if (isFavorite(data.cityName)) {
        removeFavorite(data.cityName);
      } else {
        addFavorite(data);
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  return { favorites, isFavorite, toggleFavorite, removeFavorite, mounted };
}
