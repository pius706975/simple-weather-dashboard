import type { WeatherCondition } from "@/services/interfaces/interfaces";
import type { ClassValue } from "clsx"
import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const getWeatherCondition = (weatherCode: number, isDay: boolean = true): WeatherCondition => {
    switch (weatherCode) {
        case 0:
            return {
                condition: "Clear",
                icon: isDay ? "☀️" : "🌙",
                description: "Cerah"
            };
        case 1:
        case 2:
        case 3:
            return {
                condition: "Partly Cloudy",
                icon: isDay ? "⛅" : "☁️",
                description: "Berawan"
            };
        case 45:
        case 48:
            return {
                condition: "Fog",
                icon: "🌫️",
                description: "Berkabut"
            };
        case 51:
        case 53:
        case 55:
            return {
                condition: "Drizzle",
                icon: "🌧️",
                description: "Gerimis"
            };
        case 61:
        case 63:
        case 65:
            return {
                condition: "Rain",
                icon: "🌧️",
                description: "Hujan"
            };
        case 71:
        case 73:
        case 75:
            return {
                condition: "Snow",
                icon: "❄️",
                description: "Salju"
            };
        case 77:
            return {
                condition: "Snow Grains",
                icon: "🌨️",
                description: "Butiran Salju"
            };
        case 80:
        case 81:
        case 82:
            return {
                condition: "Showers",
                icon: "🌦️",
                description: "Hujan Lebat"
            };
        case 85:
        case 86:
            return {
                condition: "Snow Showers",
                icon: "🌨️",
                description: "Hujan Salju"
            };
        case 95:
        case 96:
        case 99:
            return {
                condition: "Thunderstorm",
                icon: "⛈️",
                description: "Badai Petir"
            };
        default:
            return {
                condition: "Unknown",
                icon: "❓",
                description: "Tidak Diketahui"
            };
    }
};

export const isDayTime = (sunrise: string, sunset: string): boolean => {
    const now = new Date();
    const sunriseTime = new Date(sunrise);
    const sunsetTime = new Date(sunset);

    return now >= sunriseTime && now <= sunsetTime;
};
