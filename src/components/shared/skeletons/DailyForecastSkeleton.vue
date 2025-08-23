<script setup lang="ts">
import { Card, CardTitle, CardContent } from "@/components/ui/card"
</script>

<template>
    <Card class="lg:col-span-2 bg-transparent shadow-none border-none animate-pulse">
        <CardTitle class="p-0 text-xl font-semibold text-slate-900 dark:text-white">
            7-Day Forecast
        </CardTitle>

        <CardContent
            class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div v-for="i in 7" :key="i" :class="[
                'flex items-center justify-between p-4',
                { 'border-b border-slate-200 dark:border-slate-700': i < 7 }
            ]">
                <div class="flex items-center gap-4">
                    <div class="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                    <div>
                        <div class="h-4 w-20 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
                        <div class="h-3 w-16 bg-slate-200 dark:bg-slate-700 rounded"></div>
                    </div>
                </div>

                <div class="flex items-center gap-4">
                    <div class="h-3 w-10 bg-slate-200 dark:bg-slate-700 rounded"></div>
                    <div class="flex flex-col items-end">
                        <div class="h-4 w-12 bg-slate-200 dark:bg-slate-700 rounded mb-1"></div>
                        <div class="h-3 w-8 bg-slate-200 dark:bg-slate-700 rounded"></div>
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
</template>
