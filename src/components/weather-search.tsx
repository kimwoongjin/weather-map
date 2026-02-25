"use client";

import { useState, useCallback, useEffect, type FormEvent } from "react";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { WeatherData, WeatherErrorResponse } from "@/types/weather";

// ts: 같은 도시를 연속 클릭해도 재검색되도록 타임스탬프 포함
interface ExternalSearch {
  city: string;
  ts: number;
}

interface WeatherSearchProps {
  onWeatherData: (data: WeatherData) => void;
  externalSearch?: ExternalSearch | null;
}

export default function WeatherSearch({ onWeatherData, externalSearch }: WeatherSearchProps) {
  const [city, setCity] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 검색 실행 로직 분리 (폼 제출 & 외부 트리거 양쪽에서 호출)
  const performSearch = useCallback(
    async (searchCity: string) => {
      const trimmedCity = searchCity.trim();
      if (!trimmedCity) return;

      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(trimmedCity)}`);

        if (!response.ok) {
          const errorData: WeatherErrorResponse = await response.json();
          setError(errorData.error);
          return;
        }

        const data: WeatherData = await response.json();
        onWeatherData(data);
      } catch {
        setError("네트워크 오류가 발생했습니다. 인터넷 연결을 확인해주세요.");
      } finally {
        setIsLoading(false);
      }
    },
    [onWeatherData],
  );

  // 즐겨찾기 클릭 시 외부에서 검색 트리거
  useEffect(() => {
    if (!externalSearch) return;
    setCity(externalSearch.city);
    void performSearch(externalSearch.city);
  }, [externalSearch, performSearch]);

  const handleSearch = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      await performSearch(city);
    },
    [city, performSearch],
  );

  return (
    <div className="w-full space-y-3">
      <form onSubmit={handleSearch} className="flex gap-2">
        <Input
          type="text"
          placeholder="도시 이름을 입력하세요 (예: Seoul, Tokyo)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled={isLoading}
          className="flex-1"
        />
        <Button type="submit" disabled={isLoading || !city.trim()} size="default">
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          <span className="sr-only">검색</span>
        </Button>
      </form>

      {error && <p className="text-sm text-destructive animate-fade-in-up">{error}</p>}
    </div>
  );
}
