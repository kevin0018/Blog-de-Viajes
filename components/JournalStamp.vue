<template>
    <svg viewBox="0 0 185 120" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <g transform="rotate(-12 60 60)">
            <circle cx="60" cy="60" r="56"/>
            <circle cx="60" cy="60" r="51" stroke-dasharray="1 3"/>
            <circle cx="60" cy="60" r="35"/>
            <path :id="id" d="M18 60a42 42 0 1 1 84 0a42 42 0 1 1-84 0"/>
            <text fill="currentColor" stroke="none" font-size="8" font-weight="600" letter-spacing="2" text-anchor="middle" class="font-mono uppercase">
                <textPath :href="`#${id}`" startOffset="25%">{{ $t('brand') }}</textPath>
                <textPath :href="`#${id}`" startOffset="75%">{{ $t('brand') }}</textPath>
            </text>
            <path d="M34 62h52M46 62a14 14 0 0 1 28 0M60 35v8m-12-5 4 7m-13 1 6 5m27-13-4 7m13 1-6 5"/>
            <path v-for="y in [68,74,80]" :key="y" :transform="`translate(39 ${y})`" d="M0 0q5-4 10 0t10 0t10 0t10 0"/>
            <circle v-for="x in [18,102]" :key="x" :cx="x" cy="60" r="1.5" fill="currentColor"/>
        </g>
        <path v-for="y in [45,53,61,69]" :key="y" :transform="`translate(105 ${y})`" d="M0 0c28 10 48-15 76-5"/>
    </svg>
</template>

<script setup lang="ts">
const id = useId();
</script>
