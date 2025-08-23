<script setup lang="ts">
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import type { SunMoon } from "@/services/interfaces/interfaces"

defineProps<{
    sunMoon: SunMoon
}>()
</script>

<template>
    <Card class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
        <CardHeader>
            <CardTitle class="font-semibold text-slate-900 dark:text-white">
                Sun & Moon
            </CardTitle>
        </CardHeader>

        <CardContent class="space-y-3">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <span class="text-lg">🌅</span>
                    <span class="text-sm text-slate-600 dark:text-slate-300">Sunrise</span>
                </div>
                <span class="font-medium text-slate-900 dark:text-white">{{ sunMoon.sunrise }}</span>
            </div>

            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <span class="text-lg">🌇</span>
                    <span class="text-sm text-slate-600 dark:text-slate-300">Sunset</span>
                </div>
                <span class="font-medium text-slate-900 dark:text-white">{{ sunMoon.sunset }}</span>
            </div>
        </CardContent>
    </Card>
</template>
