<template>
    <article class="grid lg:grid-cols-[.95fr_1.05fr]">
        <header class="relative isolate flex min-h-[clamp(15rem,36svh,23rem)] flex-col justify-end bg-spain-ink px-5 pb-5 pt-20 text-white sm:px-9 sm:pb-8 lg:min-h-[35rem]">
            <OptimizedImage
                :src="baseURL + destination.imagen"
                :alt="destination.alt"
                :style="{objectPosition: destination.posicionImagen}"
                width="640" height="800" sizes="(min-width: 64rem) 33rem, 100vw"
                class="absolute inset-0 -z-20 size-full object-cover"
            />
            <div class="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/60 via-42% to-transparent to-95% lg:via-30% lg:to-70%"/>
            <p class="editorial-label text-white">{{ destination.pais }}</p>
            <h2 :id="`destination-title-${destination.id}`" class="mt-3 text-balance text-[clamp(2.4rem,11vw,4.75rem)] font-bold leading-[1.02] tracking-[-.05em] lg:text-[clamp(3.2rem,6vw,4.25rem)]">
                {{ destination.nombre }}
            </h2>
            <PhotoCredit :photo="destination" class="mt-4"/>
        </header>
        <div class="flex flex-col justify-center px-5 pt-6 sm:px-9 lg:px-11 lg:pb-10 lg:pt-14">
            <p class="text-pretty font-display text-2xl font-semibold leading-tight tracking-tight sm:text-[1.75rem]">
                {{ destination.descripcion }}
            </p>
            <GuideFacts :destination="destination" class="mt-6"/>
            <div class="order-last mt-6 pb-8 lg:order-none lg:pb-0">
                <h3 class="text-2xl font-bold text-spain-wine">{{ $t('destinations.starterPlan') }}</h3>
                <GuidePlans :plans="destination.planes" class="mt-4 space-y-3"/>
            </div>
            <div class="mt-5 flex flex-wrap items-center gap-x-3 text-sm sm:gap-x-5 sm:text-base lg:mt-7">
                <NuxtLink :to="path" class="inline-flex items-center gap-2 rounded-full bg-spain-red px-3 py-3 sm:gap-3 sm:px-5 font-bold text-white hover:bg-spain-wine focus-visible:outline-spain-wine">
                    {{ $t('destinations.fullGuide') }}
                    <Icon name="mdi:arrow-right" class="hidden size-5 min-[375px]:block"/>
                </NuxtLink>
                <NuxtLink :to="path + '#itinerary'" class="inline-flex items-center gap-2 py-3 font-bold text-spain-red hover:text-spain-wine focus-visible:outline-spain-wine">
                    <Icon name="mdi:map-marker-path" class="hidden size-5 min-[360px]:block"/>
                    {{ $t('guide.itinerary') }}
                </NuxtLink>
            </div>
        </div>
    </article>
</template>

<script setup lang="ts">
import type { Destination } from "~/types/destination";

const props = defineProps<{destination: Destination}>();
const {app: {baseURL}} = useRuntimeConfig();
const localePath = useLocalePath();
const path = computed(() => localePath(`/destinations/${props.destination.id}`));
</script>
