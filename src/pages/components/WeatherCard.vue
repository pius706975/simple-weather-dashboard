<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import type { CurrentWeather } from '@/services/interfaces/interfaces'

defineProps<{
    currentWeather: CurrentWeather
}>()
</script>

<template>
    <Card
        class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 sm:p-8 mb-8">
        <CardContent>
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <!-- Left: Main Info -->
                <div class="flex items-center gap-4 sm:gap-6 justify-center md:justify-start">
                    <div class="text-5xl sm:text-6xl">{{ currentWeather.icon }}</div>
                    <div class="text-center md:text-left">
                        <div class="text-4xl sm:text-5xl font-light text-slate-900 dark:text-white mb-1 sm:mb-2">
                            {{ currentWeather.temperature }}°
                        </div>
                        <div class="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-1">
                            {{ currentWeather.condition }}
                        </div>
                        <div class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                            Feels like {{ currentWeather.feelsLike }}°
                        </div>
                    </div>
                </div>

                <!-- Right: Extra Info -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center md:text-right flex-1">
                    <div>
                        <div class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-1">
                            Humidity
                        </div>
                        <div class="text-base sm:text-lg font-medium text-slate-900 dark:text-white">
                            {{ currentWeather.humidity }}%
                        </div>
                    </div>
                    <div>
                        <div class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-1">
                            Wind
                        </div>
                        <div class="text-base sm:text-lg font-medium text-slate-900 dark:text-white">
                            {{ currentWeather.windSpeed }} mph
                        </div>
                    </div>
                    <div>
                        <div class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-1">
                            Pressure
                        </div>
                        <div class="text-base sm:text-lg font-medium text-slate-900 dark:text-white">
                            {{ currentWeather.pressure }} mb
                        </div>
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
</template>
