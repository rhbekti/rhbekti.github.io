<script setup lang="ts">
import PageSection from '@/components/common/PageSection.vue'
import ProjectItem from '@/components/sections/ProjectItem.vue'
import { projects } from '@/data/projects'
</script>

<template>
  <PageSection id="projects" title="Featured Projects">
    <div class="grid grid-cols-1 gap-4 py-4 lg:grid-cols-2">
      <ProjectItem v-for="project in projects" :key="project.title" :project="project" />
    </div>
  </PageSection>
</template>
