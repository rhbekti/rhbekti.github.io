<script setup lang="ts">
import { Check, Circle, Dot } from '@lucide/vue'
import PageSection from '@/components/common/PageSection.vue'
import { Button } from '@/components/ui/button'
import {
  Stepper,
  StepperDescription,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from '@/components/ui/stepper'
import { workExperiences } from '@/data/work'
</script>

<template>
  <PageSection id="experience" title="Work Experience">
    <Stepper orientation="vertical" class="my-6 flex w-full max-w-md flex-col justify-start gap-10">
      <StepperItem
        v-for="(work, index) in workExperiences"
        :key="work.step"
        v-slot="{ state }"
        class="relative flex w-full items-start gap-6"
        :step="work.step"
      >
        <StepperSeparator
          v-if="index < workExperiences.length - 1"
          class="absolute top-[38px] left-[18px] block h-[105%] w-0.5 shrink-0 rounded-full bg-muted group-data-[state=completed]:bg-primary"
        />
        <StepperTrigger as-child>
          <Button
            :variant="state === 'completed' || state === 'active' ? 'default' : 'outline'"
            size="icon"
            class="z-10 shrink-0 rounded-full"
            :class="[state === 'active' && 'ring-2 ring-ring ring-offset-2 ring-offset-background']"
          >
            <Check v-if="state === 'completed'" class="size-5" />
            <Circle v-if="state === 'active'" />
            <Dot v-if="state === 'inactive'" />
          </Button>
        </StepperTrigger>
        <div class="flex flex-col gap-1">
          <StepperTitle
            :class="[state === 'active' && 'text-primary']"
            class="text-sm font-semibold transition lg:text-base"
          >
            {{ work.title }}
          </StepperTitle>
          <StepperDescription
            :class="[state === 'active' && 'text-primary']"
            class="text-xs text-muted-foreground transition md:not-sr-only lg:text-sm"
          >
            <div class="flex flex-col gap-1">
              <span>{{ work.company }}</span>
              <span>{{ work.period }}</span>
            </div>
          </StepperDescription>
        </div>
      </StepperItem>
    </Stepper>
  </PageSection>
</template>
