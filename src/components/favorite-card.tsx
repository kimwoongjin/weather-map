"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { WeatherData } from "@/types/weather";
import { getWeatherIconUrl } from "@/types/weather";

interface FavoriteCardProps {
  data: WeatherData;
  onClick: (data: WeatherData) => void;
  onRemove: (cityName: string) => void;
}

export default function FavoriteCard({
  data,
  onClick,
  onRemove,
}: FavoriteCardProps) {
  return (
    <Card
      className="w-full flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-accent/60 transition-colors group"
      role="button"
      tabIndex={0}
      onClick={() => onClick(data)}
      onKeyDown={(e) => e.key === "Enter" && onClick(data)}
    >
      {/* 날씨 아이콘 */}
      <Image
        src={getWeatherIconUrl(data.iconCode)}
        alt={data.description}
        width={44}
        height={44}
        className="drop-shadow-sm shrink-0"
      />

      {/* 도시명 + 날씨 설명 */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold leading-tight truncate">{data.cityName}</p>
        <p className="text-xs text-muted-foreground capitalize truncate mt-0.5">
          {data.description}
        </p>
      </div>

      {/* 온도 */}
      <p className="text-lg font-bold shrink-0">{data.temperature}°C</p>

      {/* 삭제 버튼 (hover 시 표시) */}
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
        onClick={(e) => {
          e.stopPropagation(); // 카드 클릭 이벤트 차단
          onRemove(data.cityName);
        }}
        aria-label={`${data.cityName} 즐겨찾기 삭제`}
      >
        <X className="h-4 w-4" />
      </Button>
    </Card>
  );
}
