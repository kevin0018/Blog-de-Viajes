<template>
    <picture class="contents">
        <source :srcset="sources.avif" :sizes="sizes" type="image/avif">
        <img :src="src" :alt="alt" :srcset="sources.webp" :sizes="sizes" v-bind="$attrs">
    </picture>
</template>

<script setup lang="ts">
import variants from "~/data/image-variants.json";

defineOptions({ inheritAttrs: false });

const props = defineProps<{
    src: string;
    alt: string;
    sizes?: string;
}>();

const sources = computed(() => {
    const avif = props.src.replace(/\.webp(?=($|[?#]))/, ".avif");
    const name = props.src.split("/").pop()?.replace(/\.webp$/, "");
    if (!props.sizes || !name || !Object.hasOwn(variants, name)) return { avif, webp: undefined };

    const widths = variants[name as keyof typeof variants];
    const srcset = (src: string) => widths.map((width, index) => {
        const path = index === widths.length - 1 ? src : src.replace(/\.(avif|webp)$/, `-${width}.$1`);
        return `${path} ${width}w`;
    }).join(", ");
    return { avif: srcset(avif), webp: srcset(props.src) };
});
</script>
