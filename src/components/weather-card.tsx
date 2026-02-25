"use client";

import Image from "next/image";
import { Droplets, Thermometer, Wind, ArrowDown, ArrowUp, Star } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { WeatherData } from "@/types/weather";
import { getWeatherIconUrl } from "@/types/weather";

interface WeatherCardProps {
  data: WeatherData;
  isFavorite?: boolean;
  onToggleFavorite?: (data: WeatherData) => void;
}

export default function WeatherCard({
  data,
  isFavorite = false,
  onToggleFavorite,
}: WeatherCardProps) {
  return (
    <Card className="w-full animate-fade-in-up overflow-hidden">
      <CardHeader className="pb-2 flex flex-row items-start justify-between">
        <CardTitle className="text-2xl font-bold">{data.cityName}</CardTitle>
        {onToggleFavorite && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onToggleFavorite(data)}
            aria-label={isFavorite ? "즐겨찾기 해제" : "즐겨찾기 추가"}
            className="h-8 w-8 shrink-0 -mt-0.5 -mr-1"
          >
            <Star
              className={`h-5 w-5 transition-colors ${
                isFavorite
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-muted-foreground hover:text-yellow-400"
              }`}
            />
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <Image
            src={getWeatherIconUrl(data.iconCode)}
            alt={data.description}
            width={100}
            height={100}
            className="drop-shadow-md"
          />
          <div>
            <p className="text-5xl font-bold tracking-tight">
              {data.temperature}°C
            </p>
            <p className="text-muted-foreground capitalize text-lg mt-1">
              {data.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <ArrowDown className="h-3.5 w-3.5 text-blue-500" />
            최저 {data.tempMin}°C
          </span>
          <span className="flex items-center gap-1">
            <ArrowUp className="h-3.5 w-3.5 text-red-500" />
            최고 {data.tempMax}°C
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-2 border-t">
          <div className="flex flex-col items-center gap-1.5 py-2">
            <Thermometer className="h-5 w-5 text-orange-500" />
            <span className="text-xs text-muted-foreground">체감 온도</span>
            <span className="text-sm font-semibold">{data.feelsLike}°C</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 py-2">
            <Droplets className="h-5 w-5 text-blue-500" />
            <span className="text-xs text-muted-foreground">습도</span>
            <span className="text-sm font-semibold">{data.humidity}%</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 py-2">
            <Wind className="h-5 w-5 text-teal-500" />
            <span className="text-xs text-muted-foreground">바람</span>
            <span className="text-sm font-semibold">{data.windSpeed} m/s</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
