<template>
    <picture class="contents">
        <source type="image/avif" :srcset="sources('avif')" :sizes="sizes">
        <img
            :src="`${baseURL}assets/images/about.webp`"
            :srcset="sources('webp')"
            :sizes="sizes"
            width="1920"
            height="1275"
            decoding="async"
            v-bind="$attrs"
        >
    </picture>
</template>

<script setup lang="ts">
defineOptions({inheritAttrs: false});
withDefaults(defineProps<{sizes?: string}>(), {sizes: "100vw"});
const {app: {baseURL}} = useRuntimeConfig();
const sources = (format: string) => [960, 1440, 1920].map(width =>
    `${baseURL}assets/images/about${width === 1920 ? "" : "-" + width}.${format} ${width}w`,
).join(", ");
</script>
