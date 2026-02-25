import { type NextRequest, NextResponse } from "next/server";
import type { OpenWeatherMapResponse, WeatherData } from "@/types/weather";

const OPENWEATHERMAP_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// OpenWeatherMap 원본 응답을 앱 내부 타입으로 변환
const transformWeatherData = (raw: OpenWeatherMapResponse): WeatherData => ({
  cityName: raw.name,
  temperature: Math.round(raw.main.temp),
  feelsLike: Math.round(raw.main.feels_like),
  tempMin: Math.round(raw.main.temp_min),
  tempMax: Math.round(raw.main.temp_max),
  humidity: raw.main.humidity,
  description: raw.weather[0]?.description ?? "",
  iconCode: raw.weather[0]?.icon ?? "01d",
  windSpeed: raw.wind.speed,
});

export async function GET(request: NextRequest): Promise<NextResponse> {
  const city = request.nextUrl.searchParams.get("city");

  if (!city) {
    return NextResponse.json(
      { error: "도시 이름을 입력해주세요." },
      { status: 400 }
    );
  }

  const apiKey = process.env.OPENWEATHERMAP_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "API 키가 설정되지 않았습니다. .env.local 파일을 확인해주세요." },
      { status: 500 }
    );
  }

  try {
    const url = new URL(OPENWEATHERMAP_BASE_URL);
    url.searchParams.set("q", city);
    url.searchParams.set("appid", apiKey);
    url.searchParams.set("units", "metric");
    url.searchParams.set("lang", "kr");

    const response = await fetch(url.toString(), {
      next: { revalidate: 300 }, // 5분 캐시
    });

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { error: `'${city}' 도시를 찾을 수 없습니다.` },
          { status: 404 }
        );
      }
      return NextResponse.json(
        { error: "날씨 정보를 가져오는 데 실패했습니다." },
        { status: response.status }
      );
    }

    const data: OpenWeatherMapResponse = await response.json();
    const weatherData = transformWeatherData(data);

    return NextResponse.json(weatherData);
  } catch {
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 }
    );
  }
}