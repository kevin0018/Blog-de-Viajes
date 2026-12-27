<template>
    <OptimizedImage
        :src="baseURL + photo.src" :alt="destination.alt"
        :width="photo.width" :height="photo.height" :widths="photo.widths"
        :crop-ratio="photo.cropRatio" :sizes="photo.sizes" :loading="lazy ? 'lazy' : 'eager'"
        :fetchpriority="lazy ? 'auto' : 'high'" decoding="async"
        v-bind="$attrs"
    />
</template>

<script setup lang="ts">
import photos from "~/data/destination-photos.json";
import type { Destination } from "~/types/destination";

defineOptions({inheritAttrs: false});

const props = defineProps<{
    destination: Destination;
    placement: "cover" | "home" | "bento" | "preview" | "guide";
}>();

const {app: {baseURL}} = useRuntimeConfig();
const lazy = computed(() => ["home", "bento"].includes(props.placement));

// object-fit: cover scales the full photograph to fill both axes before clipping it.
function imageSizes(ratio: number) {
    const fit = (width: string, height: string) => `max(${width}, calc(${height} * ${ratio}))`;
    switch (props.placement) {
        case "cover":
            return `(max-width: 52rem) ${fit("100vw", "clamp(43rem, 91svh, 52rem) * 0.74")}, ${fit("78vw", "clamp(42rem, 86svh, 54rem)")}`;
        case "home":
            return fit("min(78vw, 20rem)", "min(97.5vw, 25rem)");
        case "guide":
            return [
                `(min-width: 64rem) ${fit("min(43vw, 39rem)", "min(43vw, 39rem)")}`,
                `(min-width: 48rem) ${fit("43vw", "53.75vw")}`,
                fit("90vw", "75vw"),
            ].join(", ");
        case "preview":
            return `(min-width: 64rem) ${fit("33.25rem", "45rem")}, ${fit("100vw", "clamp(15rem, 36svh, 23rem)")}`;
        case "bento":
            return `auto, (min-width: 48rem) ${fit("min(66vw, 60rem)", "35rem")}, ${fit("100vw", "24rem")}`;
    }
}

const photo = computed(() => {
    const {id, imagen} = props.destination;
    const source = photos[id as keyof typeof photos];
    if (!source) return {src: imagen, sizes: "100vw"};
    const width = source.widths.at(-1)!;
    const ratio = width / source.height;
    return {
        src: `assets/images/${id}-cover.webp`,
        width,
        height: source.height,
        widths: source.widths,
        cropRatio: props.placement === "bento" ? ratio : undefined,
        sizes: imageSizes(ratio),
    };
});
</script>
