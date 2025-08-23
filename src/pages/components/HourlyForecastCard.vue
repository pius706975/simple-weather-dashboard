<script setup lang="ts">
import { Card, CardTitle, CardContent } from "@/components/ui/card"
import type { HourlyForecast } from "@/services/interfaces/interfaces"

defineProps<{
    hourlyForecast: HourlyForecast[]
}>()
</script>

<template>
    <Card class="mb-8 lg:col-span-2 bg-transparent shadow-none border-none">

        <CardTitle class="text-xl font-semibold text-slate-900 dark:text-white">
            Hourly Forecast
        </CardTitle>


        <CardContent class="p-0">
            <div class="flex gap-4 overflow-x-auto pb-4">
                <div v-for="hour in hourlyForecast" :key="hour.time"
                    class="flex-shrink-0 bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 text-center min-w-[100px]">
                    <div class="text-sm text-slate-500 dark:text-slate-400 mb-2">
                        {{ hour.time }}
                    </div>
                    <div class="text-2xl mb-2">
                        {{ hour.icon }}
                    </div>
                    <div class="font-medium text-slate-900 dark:text-white mb-1">
                        {{ hour.temp }}°
                    </div>
                    <div class="text-xs text-slate-500 dark:text-slate-400">
                        {{ hour.precipitation }}%
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
</template>
