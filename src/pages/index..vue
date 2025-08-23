<script setup lang="ts">
import { ref, reactive, onMounted, watch } from 'vue'
import { getWeather } from '@/services/weather'
import type { City, CurrentWeather, HourlyForecast, SunMoon, WeeklyForecast } from '@/services/interfaces/interfaces'
import ThemeChanger from '@/components/layouts/ThemeChanger.vue'
import WeatherCard from './components/WeatherCard.vue'
import HourlyForecastCard from './components/HourlyForecastCard.vue'
import DailyForecastCard from './components/DailyForecastCard.vue'
import { cn, getWeatherCondition, isDayTime } from '@/lib/utils'
import AdditionalInfo from './components/AdditionalInfo.vue'
import Button from '@/components/ui/button/Button.vue'
import WeatherCardSkeleton from '@/components/shared/skeletons/WeatherCardSkeleton.vue'
import HourlyForecastSkeleton from '@/components/shared/skeletons/HourlyForecastSkeleton.vue'
import DailyForecastSkeleton from '@/components/shared/skeletons/DailyForecastSkeleton.vue'
import AdditionalInfoSkeleton from '@/components/shared/skeletons/AdditionalInfoSkeleton.vue'

const isLoading = ref<boolean>(false)
const cities = ref<City[]>([])
const countries = ref<string[]>([])

const selectedCountry = ref<string>("")
const availableCities = ref<City[]>([])
const selectedCity = ref<City | null>(null)

const currentWeather = reactive<CurrentWeather>({
    temperature: 0,
    condition: 'Clear',
    feelsLike: 0,
    humidity: 0,
    windSpeed: 0,
    pressure: 0,
    icon: '☀️',
    description: 'Cerah',
    weatherCode: 0,
})

const hourlyForecast = ref<HourlyForecast[]>([])
const weeklyForecast = ref<WeeklyForecast[]>([])
const sunMoon = reactive<SunMoon>({
    sunrise: '',
    sunset: '',
})

watch(selectedCountry, (newCountry) => {
    availableCities.value = cities.value.filter(c => c.country === newCountry)
    selectedCity.value = availableCities.value[0] || null
})

const refreshWeather = async (): Promise<void> => {
    if (!selectedCity.value) return
    isLoading.value = true
    try {
        const city = selectedCity.value
        const data = await getWeather(city.lat, city.lng)

        const dayTime = isDayTime(data.daily.sunrise[0], data.daily.sunset[0])
        const currentCondition = getWeatherCondition(data.current.weather_code, dayTime)

        currentWeather.temperature = data.current.temperature_2m
        currentWeather.feelsLike = data.current.apparent_temperature
        currentWeather.humidity = data.current.relative_humidity_2m
        currentWeather.windSpeed = data.current.wind_speed_10m
        currentWeather.pressure = data.current.pressure_msl
        currentWeather.condition = currentCondition.condition
        currentWeather.icon = currentCondition.icon
        currentWeather.description = currentCondition.description
        currentWeather.weatherCode = data.current.weather_code

        hourlyForecast.value = data.hourly.time.slice(0, 24).map((t: string, i: number) => {
            const hourCondition = getWeatherCondition(data.hourly.weather_code[i], true)
            return {
                time: new Date(t).getHours() + ':00',
                temp: data.hourly.temperature_2m[i],
                icon: hourCondition.icon,
                precipitation: data.hourly.precipitation[i],
                condition: hourCondition.condition,
                weatherCode: data.hourly.weather_code[i],
            }
        })

        weeklyForecast.value = data.daily.time.map((t: string, i: number) => {
            const dailyCondition = getWeatherCondition(data.daily.weather_code[i], true)
            return {
                day: new Date(t).toLocaleDateString('en-US', { weekday: 'long' }),
                condition: dailyCondition.condition,
                high: data.daily.temperature_2m_max[i],
                low: data.daily.temperature_2m_min[i],
                precipitation: data.daily.precipitation_sum[i],
                icon: dailyCondition.icon,
                description: dailyCondition.description,
                weatherCode: data.daily.weather_code[i],
            }
        })

        sunMoon.sunrise = new Date(data.daily.sunrise[0]).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        })
        sunMoon.sunset = new Date(data.daily.sunset[0]).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        })
    } catch (err) {
        console.error('Error fetching weather data:', err)
    } finally {
        isLoading.value = false
    }
}

onMounted(async () => {
    try {
        const res = await fetch("/countries.json")
        const data: City[] = await res.json()

        data.sort((a, b) => {
            if (a.country === b.country) {
                return a.city.localeCompare(b.city)
            }
            return a.country.localeCompare(b.country)
        })

        cities.value = data
        countries.value = [...new Set(data.map(c => c.country))]
        selectedCountry.value = countries.value[0]
        availableCities.value = data.filter(c => c.country === selectedCountry.value)
        selectedCity.value = availableCities.value[0]

        refreshWeather()
    } catch (err) {
        console.error("Failed to load countries.json:", err)
    }
})
</script>


<template>
    <div class="min-h-screen bg-gradient-to-br from-sky-50 to-emerald-50 dark:from-slate-900 dark:to-slate-800 p-4">
        <div class="max-w-6xl mx-auto">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4 sm:gap-0">
                <div>
                    <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white text-center sm:text-left">
                        Weather Dashboard
                    </h1>
                </div>

                <div class="flex flex-wrap items-center justify-center sm:justify-end gap-3">
                    <select v-model="selectedCountry"
                        class="p-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white">
                        <option v-for="c in countries" :key="c">{{ c }}</option>
                    </select>

                    <select v-model="selectedCity" @change="refreshWeather"
                        class="p-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white">
                        <option v-for="city in availableCities" :key="city.id" :value="city">
                            {{ city.city }}
                        </option>
                    </select>

                    <Button @click="refreshWeather" :disabled="isLoading"
                        :class="cn('p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 disabled:opacity-50', 'hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors')">
                        <svg :class="['w-5 h-5 text-slate-600 dark:text-slate-300', { 'animate-spin': isLoading }]"
                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                    </Button>

                    <ThemeChanger />
                </div>
            </div>

            <WeatherCard v-if="!isLoading" :currentWeather="currentWeather" />
            <WeatherCardSkeleton v-else />

            <HourlyForecastCard v-if="!isLoading" :hourlyForecast="hourlyForecast" />
            <HourlyForecastSkeleton v-else />

            <div class="grid lg:grid-cols-3 gap-8">
                <DailyForecastCard v-if="!isLoading" :weekly-forecast="weeklyForecast" />
                <DailyForecastSkeleton v-else />

                <div class="space-y-6">
                    <AdditionalInfo v-if="!isLoading" :sunMoon="sunMoon" />
                    <AdditionalInfoSkeleton v-else />
                </div>
            </div>
        </div>
    </div>
</template>
