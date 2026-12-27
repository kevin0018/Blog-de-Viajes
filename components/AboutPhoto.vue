<template>
    <figure>
        <picture>
            <source type="image/avif" :srcset="sources('avif')" :sizes="sizes">
            <img
                :src="`${baseURL}assets/images/about.webp`"
                :srcset="sources('webp')"
                :sizes="sizes"
                :alt="$t('about.imageAlt')"
                :loading="compact ? 'lazy' : 'eager'"
                :fetchpriority="compact ? 'auto' : 'high'"
                width="1920"
                height="1275"
                decoding="async"
                class="w-full object-cover object-[50%_62%]"
                :class="compact ? 'aspect-[3/2] max-h-60' : 'aspect-[3/2] max-h-[28rem] md:aspect-[6/5] lg:aspect-[3/2]'"
            >
        </picture>
        <figcaption class="mt-1 text-balance text-right text-xs text-spain-ink/75">
            <PhotoCredit :photo="photo" class="[&_a]:whitespace-nowrap [&_a:focus-visible]:outline-spain-wine"/>
        </figcaption>
    </figure>
</template>

<script setup lang="ts">
const props = defineProps<{compact?: boolean}>();
const {app: {baseURL}} = useRuntimeConfig();
const photo = {
    autor: "Urban Vintage",
    creditoAutorUrl: "https://unsplash.com/es/@urban_vintage?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    creditoUnsplashUrl: "https://unsplash.com/es/fotos/fotografia-de-paisaje-de-montana-golpeada-por-los-rayos-del-sol-78A265wPiO4?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
};
const sizes = computed(() => props.compact
    ? "(min-width: 64rem) 22rem, 38vw"
    : "(min-width: 90rem) 40rem, (min-width: 48rem) 45vw, 90vw");
const sources = (format: string) => [960, 1440, 1920].map(width =>
    `${baseURL}assets/images/about${width === 1920 ? "" : "-" + width}.${format} ${width}w`,
).join(", ");
</script>
