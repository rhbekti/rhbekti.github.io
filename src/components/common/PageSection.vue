<script setup lang="ts">
defineProps<{
  id: string
  title: string
}>()
</script>

<template>
  <section :id="id" :aria-labelledby="`${id}-title`" class="scroll-mt-20">
    <h2
      :id="`${id}-title`"
      class="mt-6 mb-4 text-xl font-semibold text-gray-700 lg:text-2xl dark:text-slate-200"
    >
      {{ title }}
    </h2>
    <div class="outline-dashed outline-1"></div>
    <slot />
  </section>
</template>
