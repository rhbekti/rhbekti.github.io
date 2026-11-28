<script setup lang="ts">
import { MapPinIcon, Terminal, Timer } from '@lucide/vue'
import { Badge } from '@/components/ui/badge';
import SubTitle from '../SubTitle.vue';

const highlights = [
  { icon: Terminal, label: 'Software Engineer' },
  { icon: Timer, label: '3+ YRS EXP' },
  { icon: MapPinIcon, label: 'Kebumen, Indonesia' },
]
</script>

<template>
  <section class="flex flex-row items-center">
    <div class="w-full">
      <div class="mb-10 flex flex-col lg:flex-row flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2.5">
          <span class="relative flex size-2 shrink-0">
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-60"></span>
            <span class="relative inline-flex size-2 rounded-full bg-green-500"></span>
          </span><span class="font-mono text-[10px] uppercase tracking-[0.25em] text-green-500">Open_to_Work</span>
        </div>
        <span class="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Full-time<span
            class="mx-2 text-foreground/20">// </span>Neutron Group</span>
      </div>
      <div class="flex">
        <div>
          <div class="my-4">
            <h1 class="text-5xl text-center lg:text-start lg:text-7xl font-bold text-gray-800dark:text-slate-200">Hi,
              I'm Bekti</h1>
          </div>

          <ul class="mb-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-5 lg:justify-start">
            <template v-for="(item, index) in highlights" :key="item.label">
              <li v-if="index > 0" aria-hidden="true" class="hidden h-3 w-px bg-foreground/10 sm:block" />
              <li>
                <Badge variant="outline">
                  <component :is="item.icon" />
                  {{ item.label }}
                </Badge>
              </li>
            </template>
          </ul>

          <p class="mt-6 max-w-2xl text-pretty leading-7">
            Passionate full-stack developer specializing in craft and architecture
            with Laravel, Filament, Python, Odoo, and Vue.js. Dedicated to building
            reliable, high-performance web systems and developer-centric internal
            tooling.
          </p>
        </div>
      </div>
    </div>
  </section>
  <section>
    <div class="mb-2">
      <SubTitle title="Core Technologies & Tooling" />
    </div>
    <div class="outline-dashed outline-1"></div>
    <div class="overflow-x-hidden relative">
      <div class="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white dark:from-gray-900 to-transparent z-10">
      </div>
      <div
        class="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white dark:from-gray-900 to-transparent z-10">
      </div>

      <div class="flex animate-marquee whitespace-nowrap py-12">
        <span class="text-xl font-semibold font-mono mx-4">
          PYTHON
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          LARAVEL
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          FILAMENT
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          ODOO
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          TAILWIND
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          DOCKER
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          FastAPI
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          JAVASCRIPT
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          FIGMA
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          LINUX
        </span>

        <span class="text-xl font-semibold font-mono mx-4">
          PHP
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          LARAVEL
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          FILAMENT
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          ODOO
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          TAILWIND
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          DOCKER
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          FastAPI
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          JAVASCRIPT
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          FIGMA
        </span>
        <span class="text-xl font-semibold font-mono mx-4">
          LINUX
        </span>
      </div>
    </div>
  </section>
</template>
