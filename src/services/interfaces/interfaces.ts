export interface CurrentWeather {
    temperature: number;
    condition: string;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    pressure: number;
    icon: string;
    description: string;
    weatherCode: number;
}

export interface HourlyForecast {
    time: string;
    temp: number;
    icon: string;
    precipitation: number;
    condition: string;
    weatherCode: number;
}

export interface WeeklyForecast {
    day: string;
    condition: string;
    high: number;
    low: number;
    precipitation: number;
    icon: string;
    description: string;
    weatherCode: number;
}

export interface SunMoon {
    sunrise: string;
    sunset: string;
}

export interface City {
    city: string;
    country: string;
    lat: number;
    lng: number;
    id: number;
}

export interface WeatherCondition {
    condition: string;
    icon: string;
    description: string;
}
