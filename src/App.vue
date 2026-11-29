<script setup lang="ts">
import { AboutSection } from '@/components/about'
import { CtaSection } from '@/components/cta'
import { EducationSection } from '@/components/education'
import { FooterSection } from '@/components/footer'
import { HeaderSection } from '@/components/header'
import { ProjectSection } from '@/components/project'
import { SkillsSection } from '@/components/skills'
import { WorkSection } from '@/components/work'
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
