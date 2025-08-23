import api from "@/services/instance/api";

export const getWeather = async (lat: number, lon: number) => {
    const params = {
        latitude: lat,
        longitude: lon,
        current: [
            "temperature_2m",
            "apparent_temperature",
            "relative_humidity_2m",
            "pressure_msl",
            "surface_pressure",
            "wind_speed_10m",
            "weather_code",
            "precipitation"
        ].join(","),
        hourly: ["temperature_2m", "precipitation", "weather_code"].join(","),
        daily: [
            "temperature_2m_max",
            "temperature_2m_min",
            "precipitation_sum",
            "sunrise",
            "sunset",
            "weather_code"
        ].join(","),
        timezone: "auto",
    };

    const res = await api.get("/forecast", { params });
    return res.data;
};