<script setup lang="ts">
import {
    Card,
    CardContent,
    CardFooter,
} from '@/components/ui/card'
import { Download, Mail } from '@lucide/vue';
import { Button } from '@/components/ui/button';
</script>

<template>
    <section>
        <Card>
            <CardContent>
                <h4 class="scroll-m-20 mb-3 text-xl font-semibold tracking-tight">Let's build something exceptional <br>
                    together.</h4>
                <p class="leading-7 [&:not(:first-child)]:mt-6">I am currently open for full-time roles, contract
                    missions, or engineering <br> consultation. Drop an
                    email or reach out on social channels.</p>
            </CardContent>
            <CardFooter>
                <div class="flex flex-col items-center md:items-start md:flex-row gap-2 w-full">
                    <Button>
                        <Mail />
                        rhbekti.ac.id@gmail.com
                    </Button>
                    <Button variant="outline">
                        <Download />
                        Download CV
                    </Button>
                </div>
            </CardFooter>
        </Card>
    </section>
</template>