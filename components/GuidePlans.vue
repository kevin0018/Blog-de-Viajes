<template>
    <ol>
        <li v-for="(plan, index) in plans" :key="plan" class="flex items-baseline gap-4">
            <span aria-hidden="true" class="w-[1.4em] shrink-0 font-display text-[1.45em] italic leading-none text-spain-red">{{ String(index + 1).padStart(2, '0') }}</span>
            <p class="text-pretty leading-relaxed">{{ plan }}</p>
        </li>
    </ol>
</template>

<script setup lang="ts">
defineProps<{plans: readonly string[]}>();
</script>
