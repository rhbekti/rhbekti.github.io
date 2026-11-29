<script setup lang="ts">
import PageSection from '@/components/common/PageSection.vue'
import { skills } from '@/data/skills'

const marqueeSkills = [...skills, ...skills]
</script>

<template>
  <PageSection id="skills" title="Core Technologies & Tooling">
    <div class="relative overflow-x-hidden">
      <div
        class="absolute top-0 left-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent dark:from-gray-900"
      ></div>
      <div
        class="absolute top-0 right-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent dark:from-gray-900"
      ></div>

      <div class="animate-marquee flex py-12 whitespace-nowrap">
        <span
          v-for="(skill, index) in marqueeSkills"
          :key="index"
          class="mx-4 font-mono text-xl font-semibold"
        >
          {{ skill }}
        </span>
      </div>
    </div>
  </PageSection>
</template>
