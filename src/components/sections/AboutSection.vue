<script setup lang="ts">
import { MapPinIcon, Terminal, Timer } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'

const highlights = [
  { icon: Terminal, label: 'Software Engineer' },
  { icon: Timer, label: '3+ YRS EXP' },
  { icon: MapPinIcon, label: 'Kebumen, Indonesia' },
]
</script>

<template>
  <section id="about" class="flex scroll-mt-20 flex-row items-center">
    <div class="w-full">
      <div class="mb-10 flex flex-col flex-wrap items-center justify-between gap-3 lg:flex-row">
        <div class="flex items-center gap-2.5">
          <span class="relative flex size-2 shrink-0">
            <span
              class="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-60"
            ></span>
            <span class="relative inline-flex size-2 rounded-full bg-green-500"></span>
          </span>
          <span class="font-mono text-[10px] tracking-[0.25em] text-green-500 uppercase">
            Open_to_Work
          </span>
        </div>
        <span class="font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
          Full-time<span class="mx-2 text-foreground/20">// </span>Neutron Group
        </span>
      </div>
      <div class="flex">
        <div>
          <div class="my-4">
            <h1
              class="text-center text-5xl font-bold text-gray-800 lg:text-start lg:text-7xl dark:text-slate-200"
            >
              Hi, I'm Bekti
            </h1>
          </div>

          <ul
            class="mb-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-5 lg:justify-start"
          >
            <template v-for="(item, index) in highlights" :key="item.label">
              <li
                v-if="index > 0"
                aria-hidden="true"
                class="hidden h-3 w-px bg-foreground/10 sm:block"
              />
              <li>
                <Badge variant="outline">
                  <component :is="item.icon" />
                  {{ item.label }}
                </Badge>
              </li>
            </template>
          </ul>

          <p class="mt-6 max-w-2xl leading-7 text-pretty">
            Passionate full-stack developer specializing in craft and architecture with Laravel,
            Filament, Python, Odoo, and Vue.js. Dedicated to building reliable, high-performance web
            systems and developer-centric internal tooling.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
