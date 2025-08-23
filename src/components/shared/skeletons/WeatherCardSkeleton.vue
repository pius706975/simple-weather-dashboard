<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
</script>

<template>
    <Card
        class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 sm:p-8 mb-8">
        <CardContent>
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6 animate-pulse">
                <div class="flex items-center gap-4 sm:gap-6 justify-center md:justify-start">
                    <div class="w-14 h-14 sm:w-16 sm:h-16 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                    <div class="text-center md:text-left space-y-2">
                        <div class="h-8 sm:h-10 w-20 sm:w-28 bg-slate-200 dark:bg-slate-700 rounded"></div>
                        <div class="h-4 w-24 sm:w-32 bg-slate-200 dark:bg-slate-700 rounded"></div>
                        <div class="h-3 w-28 sm:w-36 bg-slate-200 dark:bg-slate-700 rounded"></div>
                    </div>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center md:text-right flex-1">
                    <div v-for="i in 4" :key="i" class="space-y-2">
                        <div class="h-3 w-16 bg-slate-200 dark:bg-slate-700 rounded mx-auto md:ml-auto"></div>
                        <div class="h-5 w-12 bg-slate-200 dark:bg-slate-700 rounded mx-auto md:ml-auto"></div>
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
</template>
