<template>
    <picture :class="cropRatio ? 'crop' : 'contents'" :style="cropRatio ? {'--photo-ratio': cropRatio} : undefined">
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
    widths?: readonly number[];
    cropRatio?: number;
}>();

const sources = computed(() => {
    const avif = props.src.replace(/\.webp(?=($|[?#]))/, ".avif");
    const name = props.src.split("/").pop()?.replace(/\.webp$/, "");
    const widths = props.widths ?? (name && Object.hasOwn(variants, name) ? variants[name as keyof typeof variants] : undefined);
    if (!props.sizes || !widths) return { avif, webp: undefined };

    const srcset = (src: string) => widths.map((width, index) => {
        const path = index === widths.length - 1 ? src : src.replace(/\.(avif|webp)$/, `-${width}.$1`);
        return `${path} ${width}w`;
    }).join(", ");
    return { avif: srcset(avif), webp: srcset(props.src) };
});
</script>

<style scoped>
/* With sizes=auto the browser measures the image box. Include the part clipped
   by a tall card so panoramas retain enough pixels at every grid breakpoint. */
.crop {
    position: absolute;
    inset: 0;
    z-index: -20;
    display: block;
    overflow: hidden;
    container-type: size;
    content-visibility: auto;
}

@supports (width: 1cqh) {
    .crop img {
        width: max(100%, calc(100cqh * var(--photo-ratio)));
        max-width: none;
        left: 50%;
        translate: -50% 0;
    }
}
</style>
