<script setup lang="ts">
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuIndicator,
  NavigationMenuViewport,
} from '@/components/ui/navigation-menu'
import ModeToggle from '../ModeToggle.vue';
</script>

<template>
  <header class="fixed top-0 z-40 w-full">
    <div class="border-b backdrop-blur-xl">
      <nav class="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a class="font-mono text-sm font-semibold tracking-tight uppercase text-foreground transition-colors hover:text-primary"
          href="/">RHBEKTI</a>
        <div class="hidden md:block">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink href="/">About</NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="/">Skills</NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="/">Experience</NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="/">Projects</NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="/">Education</NavigationMenuLink>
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
