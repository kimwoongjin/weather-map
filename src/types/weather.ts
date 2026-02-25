// OpenWeatherMap API 원본 응답 타입
export interface OpenWeatherMapResponse {
  coord: {
    lon: number;
    lat: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  wind: {
    speed: number;
    deg: number;
  };
  clouds: {
    all: number;
  };
  name: string;
  cod: number;
}

// 앱 내부에서 사용하는 날씨 데이터 타입
export interface WeatherData {
  cityName: string;
  temperature: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  description: string;
  iconCode: string;
  windSpeed: number;
}

// API 에러 응답 타입
export interface WeatherErrorResponse {
  error: string;
}

// OpenWeatherMap 아이콘 코드 → 이미지 URL 변환
export const getWeatherIconUrl = (iconCode: string): string =>
  `https://openweathermap.org/img/wn/${iconCode}@2x.png`;