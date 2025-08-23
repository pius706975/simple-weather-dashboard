<script setup lang="ts">
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
</script>

<template>
    <Card
        class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 animate-pulse">
        <CardHeader>
            <CardTitle class="font-semibold text-slate-900 dark:text-white">
                Sun & Moon
            </CardTitle>
        </CardHeader>

        <CardContent class="space-y-3">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <span class="text-lg">🌅</span>
                    <span class="h-3 w-16 bg-slate-200 dark:bg-slate-700 rounded"></span>
                </div>
                <span class="h-4 w-12 bg-slate-200 dark:bg-slate-700 rounded"></span>
            </div>

            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <span class="text-lg">🌇</span>
                    <span class="h-3 w-16 bg-slate-200 dark:bg-slate-700 rounded"></span>
                </div>
                <span class="h-4 w-12 bg-slate-200 dark:bg-slate-700 rounded"></span>
            </div>
        </CardContent>
    </Card>
</template>
