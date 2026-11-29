<script setup lang="ts">
import ModeToggle from '@/components/common/ModeToggle.vue'
import {
  NavigationMenu,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuViewport,
} from '@/components/ui/navigation-menu'
import { navLinks } from '@/data/nav'
</script>

<template>
  <header class="fixed top-0 z-40 w-full">
    <div class="border-b backdrop-blur-xl">
      <nav class="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a
          class="font-mono text-sm font-semibold tracking-tight text-foreground uppercase transition-colors hover:text-primary"
          href="#about"
        >
          RHBEKTI
        </a>
        <div class="hidden md:block">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem v-for="link in navLinks" :key="link.label">
                <NavigationMenuLink :href="link.href">{{ link.label }}</NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuIndicator />
            </NavigationMenuList>
            <NavigationMenuViewport />
          </NavigationMenu>
        </div>
        <div>
          <ModeToggle />
        </div>
      </nav>
    </div>
  </header>
</template>
