<script setup lang="ts">
import type { Education } from '@/types'

defineProps<{ education: Education }>()
</script>

<template>
  <div class="mb-4 flex flex-row items-center justify-between">
    <div class="flex items-center gap-4">
      <div
        class="hidden h-16 w-16 overflow-hidden rounded-xl border border-gray-300 p-3 shadow-md md:block xl:rounded-full dark:bg-white"
      >
        <img
          :src="education.logo"
          :alt="`${education.institution} logo`"
          class="h-full w-full object-cover"
        />
      </div>
      <div>
        <h3 class="font-semibold text-gray-700 dark:text-slate-100">{{ education.institution }}</h3>
        <p class="font-mono text-sm font-medium text-gray-500 dark:text-slate-200">
          {{ education.program }}
        </p>
      </div>
    </div>
    <div>
      <span class="text-gray-500 dark:text-slate-100">{{ education.period }}</span>
    </div>
  </div>
</template>
