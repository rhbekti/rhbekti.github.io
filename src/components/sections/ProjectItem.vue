<script setup lang="ts">
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Project } from '@/types'

defineProps<{ project: Project }>()
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>{{ project.title }}</CardTitle>
    </CardHeader>
    <CardContent>
      <p>{{ project.description }}</p>
    </CardContent>
    <CardFooter>
      <div class="flex flex-row gap-2">
        <Badge v-for="tech in project.technologies" :key="tech">{{ tech }}</Badge>
      </div>
    </CardFooter>
  </Card>
</template>
