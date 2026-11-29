<script setup lang="ts">
import PageSection from '@/components/common/PageSection.vue'
import EducationItem from '@/components/education/EducationItem.vue'
import { education } from '@/data/education'
</script>

<template>
  <PageSection id="education" title="Education">
    <div class="py-4">
      <EducationItem :education="education" />
    </div>
  </PageSection>
</template>
