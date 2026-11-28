<script setup lang="ts">
import { Header } from '@/components/header'
import { WorkList } from '@/components/work'
import SubTitle from '@/components/SubTitle.vue'
import { About } from '@/components/about'
import { Education } from '@/components/education'
import { ProjectList } from '@/components/project'
import { CtaSection } from '@/components/cta'
import { FooterSection } from '@/components/footer'
</script>

<template>
  <Header />

  <main class="relative mx-auto flex w-full max-w-5xl flex-1 flex-col pt-32 px-8 my-4">
    <About />

    <!-- Work Experience -->
    <SubTitle title="Work Experience" />
    <div class="outline-dashed outline-1"></div>
    <WorkList />

    <!-- Featured Projects -->
    <SubTitle title="Featured Projects" />
    <div class="outline-dashed outline-1"></div>
    <ProjectList />

    <SubTitle title="Education" />
    <div class="outline-dashed outline-1"></div>
    <Education />

    <CtaSection />
  </main>

  <FooterSection />

</template>

<style scoped></style>
