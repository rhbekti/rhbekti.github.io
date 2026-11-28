<script setup lang="ts">
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge';
</script>

<template>
    <div class="py-4">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
                <CardHeader>
                    <CardTitle>Academic Portal & CBT</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Comprehensive student assessment & computer-based examination portal handling simultaneous
                        student attempts with instant automated grading and reporting.</p>
                </CardContent>
                <CardFooter>
                    <div class="flex flex-row gap-2">
                        <Badge>Fastify</Badge>
                        <Badge>Vue Js</Badge>
                    </div>
                </CardFooter>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Enterprise Filament Resource Suite</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Modular administrative control system built with Filament v3, featuring dynamic role-based
                        permissions, automated audit logs, and analytics charts.</p>
                </CardContent>
                <CardFooter>
                    <div class="flex flex-row gap-2">
                        <Badge>Laravel</Badge>
                        <Badge>Filament</Badge>
                    </div>
                </CardFooter>
            </Card>
        </div>
    </div>
</template>