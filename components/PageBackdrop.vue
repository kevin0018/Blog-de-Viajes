<template>
    <div class="flex min-w-0 flex-col px-4 pt-5 sm:px-8 sm:pt-10">
        <slot/>

        <figure v-if="photo" class="mt-5 self-end sm:mt-10">
            <div class="absolute inset-0 -z-10 overflow-hidden" :class="{'harbour-shade': shaded}">
                <OptimizedImage
                    :src="baseURL + photo.imagen" :alt="photo.alt"
                    :sizes="shaded ? 'max(100vw, 70rem)' : '(min-width: 64rem) max(100vw, 100rem), 90rem'"
                    class="size-full object-cover" :class="shaded ? 'object-[85%_50%] lg:object-center' : 'mountains'"
                    decoding="async" fetchpriority="high"
                />
            </div>
            <figcaption class="bg-black/70 px-3 py-1 text-right text-white">
                <PhotoCredit :photo="photo" class="[&_a]:whitespace-nowrap"/>
            </figcaption>
        </figure>
    </div>
</template>

<script setup lang="ts">
import type { Destination } from "~/types/destination";

defineProps<{
    photo?: Pick<Destination, "imagen" | "alt" | "autor" | "creditoAutorUrl" | "creditoUnsplashUrl">;
    shaded?: boolean;
}>();
const {app: {baseURL}} = useRuntimeConfig();
</script>

<style scoped>
/* Keep the walker to the right of the letter on wider screens. */
:deep(.mountains) {
    object-position: 79% 62%;
}

@media (min-width: 48rem) {
    :deep(.mountains) { object-position: 28% 62%; }
}

@media (min-width: 75rem) {
    :deep(.mountains) {
        min-width: calc(75% + 40rem);
        object-position: left 62%;
    }
}

.harbour-shade::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgb(9 17 24 / 80%), rgb(9 17 24 / 62%) 45%, transparent 85%);
}

@media (width < 64rem) {
    .harbour-shade::after {
        background: linear-gradient(rgb(9 17 24 / 78%), rgb(9 17 24 / 63%) 36%, transparent 70%);
    }
}
</style>
