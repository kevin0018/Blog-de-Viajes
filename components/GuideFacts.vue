<template>
    <dl class="grid grid-cols-[2fr_3fr] gap-3 border-y border-spain-sand py-4">
        <div>
            <dt>{{ $t('destinations.idealStay') }}</dt>
            <dd>{{ destination.estancia }}</dd>
        </div>
        <div>
            <dt>{{ $t('destinations.bestTime') }}</dt>
            <dd>{{ destination.mejorEpoca }}</dd>
        </div>
    </dl>
</template>

<script setup lang="ts">
import type { Destination } from "~/types/destination";

defineProps<{destination: Destination}>();
</script>

<style scoped>
dt {
    font: 600 .7rem/1.5 var(--font-utility);
    color: var(--color-spain-red);
    letter-spacing: .08em;
    text-transform: uppercase;
}
dd {
    margin-top: .35rem;
    font-weight: 700;
    text-wrap: pretty;
}
</style>
