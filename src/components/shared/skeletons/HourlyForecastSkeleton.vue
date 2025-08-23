<script setup lang="ts">
import { Card, CardTitle, CardContent } from "@/components/ui/card"
</script>

<template>
    <Card class="mb-8 lg:col-span-2 bg-transparent shadow-none border-none">
        <CardTitle class="text-xl font-semibold text-slate-900 dark:text-white">
            24-Hour Forecast
        </CardTitle>

        <CardContent class="p-0">
            <div class="flex gap-4 overflow-x-auto pb-4">
                <div v-for="i in 8" :key="i"
                    class="flex-shrink-0 bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 text-center min-w-[100px] animate-pulse">
                    <div class="h-4 w-12 mx-auto mb-2 bg-slate-200 dark:bg-slate-700 rounded"></div>
                    <div class="h-8 w-8 mx-auto mb-2 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                    <div class="h-5 w-10 mx-auto mb-1 bg-slate-200 dark:bg-slate-700 rounded"></div>
                    <div class="h-3 w-8 mx-auto bg-slate-200 dark:bg-slate-700 rounded"></div>
                </div>
            </div>
        </CardContent>
    </Card>
</template>
