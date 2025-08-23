<script setup lang="ts">
import { Card, CardTitle, CardContent } from "@/components/ui/card"
import type { WeeklyForecast } from "@/services/interfaces/interfaces"

defineProps<{
    weeklyForecast: WeeklyForecast[]
}>()
</script>

<template>
    <Card class="lg:col-span-2 bg-transparent shadow-none border-none">
        <CardTitle class="p-0 text-xl font-semibold text-slate-900 dark:text-white">
            Daily Forecast
        </CardTitle>

        <CardContent
            class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div v-for="(day, index) in weeklyForecast" :key="day.day" :class="[
                'flex items-center justify-between p-4',
                { 'border-b border-slate-200 dark:border-slate-700': index < weeklyForecast.length - 1 }
            ]">
                <div class="flex items-center gap-4">
                    <div class="text-2xl">{{ day.icon }}</div>
                    <div>
                        <div class="font-medium text-slate-900 dark:text-white">{{ day.day }}</div>
                        <div class="text-sm text-slate-500 dark:text-slate-400">{{ day.condition }}</div>
                    </div>
                </div>

                <div class="flex items-center gap-4">
                    <div class="text-sm text-slate-500 dark:text-slate-400">{{ day.precipitation }}%</div>
                    <div class="text-right">
                        <span class="font-medium text-slate-900 dark:text-white">{{ day.high }}°</span>
                        <span class="text-slate-500 dark:text-slate-400 ml-2">{{ day.low }}°</span>
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
</template>
