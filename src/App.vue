<script setup lang="ts">
import FooterSection from '@/components/layout/FooterSection.vue'
import HeaderSection from '@/components/layout/HeaderSection.vue'
import {
  AboutSection,
  CtaSection,
  EducationSection,
  ProjectSection,
  SkillsSection,
  WorkSection,
} from '@/components/sections'
</script>

<template>
  <HeaderSection />

  <main class="relative mx-auto my-4 flex w-full max-w-5xl flex-1 flex-col px-8 pt-32">
    <AboutSection />
    <SkillsSection />
    <WorkSection />
    <ProjectSection />
    <EducationSection />
    <CtaSection />
  </main>

  <FooterSection />
</template>
