<template>
    <section v-if="city" aria-labelledby="home-hero-title" class="cover relative isolate overflow-hidden text-white">
        <div class="cover-photo absolute right-0 -z-20">
            <OptimizedImage
                :key="city.id" v-bind="coverImage" :alt="city.alt" fetchpriority="high"
                class="size-full object-cover object-[50%_62%]"
            />
        </div>
        <div class="cover-inner mx-auto flex max-w-[90rem] flex-col">
            <div class="my-auto">
                <p class="editorial-label text-spain-yellow">{{ $t('hero.kicker', {count: destinations.length}) }}</p>
                <h1 id="home-hero-title" class="cover-title">
                    {{ $t('hero.title1') }}
                    <em class="block text-spain-yellow">{{ $t('hero.title2') }}</em>
                </h1>
                <p class="max-w-[25rem] text-pretty leading-relaxed sm:text-lg">{{ $t('hero.copy', {durations: durationChoices}) }}</p>
                <div class="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm sm:gap-x-6 sm:text-base">
                    <NuxtLink :to="localePath('/destinations')" class="inline-flex items-center gap-2 rounded-full sm:gap-4 bg-spain-yellow px-4 py-3.5 sm:px-6 font-bold text-spain-ink transition-colors hover:bg-spain-paper">
                        {{ $t('hero.route') }} <Icon name="mdi:arrow-right" class="size-5"/>
                    </NuxtLink>
                    <NuxtLink :to="localePath('/blog')" class="inline-flex items-center gap-2 py-3 font-bold hover:text-spain-yellow">
                        <Icon name="mdi:book-open-page-variant-outline" class="size-5"/> {{ $t('hero.journal') }}
                    </NuxtLink>
                </div>
            </div>

            <div class="cover-controls flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                    <button
                        v-for="step in [-1, 1]" :key="step" type="button"
                        class="grid size-11 place-items-center rounded-full border border-white/60 transition-colors hover:bg-white hover:text-spain-ink"
                        :aria-label="step < 0 ? $t('hero.previous') : $t('hero.next')"
                        @click="index = (index + step + covers.length) % covers.length"
                    >
                        <Icon :name="step < 0 ? 'mdi:arrow-left' : 'mdi:arrow-right'" class="size-5"/>
                    </button>
                    <div aria-hidden="true" class="ml-4 hidden items-center gap-4 font-mono text-xs sm:flex">
                        {{ String(index + 1).padStart(2, '0') }}
                        <div class="flex gap-1">
                            <span v-for="(cover, i) in covers" :key="cover.id" class="h-0.5 w-7" :class="i === index ? 'bg-spain-yellow' : 'bg-white/35'"/>
                        </div>
                        {{ String(covers.length).padStart(2, '0') }}
                    </div>
                </div>
                <div aria-live="polite" aria-atomic="true" class="flex min-w-0 flex-col items-end text-right">
                    <NuxtLink :to="localePath(`/destinations/${city.id}`)" class="inline-flex items-center gap-1 py-1 text-sm font-bold sm:gap-2 sm:text-base hover:text-spain-yellow">
                        <Icon name="mdi:map-marker-outline" class="size-5 text-spain-yellow"/>
                        {{ city.nombre }}, {{ city.pais }} <Icon name="mdi:arrow-top-right" class="size-4"/>
                    </NuxtLink>
                    <PhotoCredit :photo="city" class="text-white/90"/>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const { app: { baseURL } } = useRuntimeConfig();
const localePath = useLocalePath();
const { destinations, durationChoices, coverDestinations: covers } = useTravelContent();
const index = ref(0);
const city = computed(() => covers.value[index.value]);
const coverImage = computed(() => city.value?.id === "barcelona" ? {
    src: baseURL + "assets/images/barcelona-cover.webp",
    width: 4000,
    height: 2667,
    // The 3:2 photograph must also cover the slot height (74% of the cover on phones).
    sizes: "(max-width: 52rem) max(100vw, clamp(48rem, 101svh, 58rem)), max(78vw, clamp(63rem, 129svh, 81rem))",
} : {
    src: baseURL + city.value?.imagen,
    width: 1500,
    height: 997,
    sizes: "(max-width: 52rem) 100vw, 78vw",
});
</script>

<style scoped>
.cover {
    background: #191915;
}

.cover-inner {
    min-height: clamp(42rem, 86svh, 54rem);
    padding: 8rem clamp(1.25rem, 5vw, 5rem) 2rem;
}

.cover-photo {
    width: 78%;
    height: 100%;
    mask-image: linear-gradient(to right, transparent, black 44%);
}

.cover::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
        linear-gradient(to right, #191915bd, #19191588 33%, transparent 62%),
        linear-gradient(to bottom, #120e0bdd, transparent 28%, transparent 62%, #120e0be6);
}

.cover-title {
    margin: 1.5rem 0;
    font-size: clamp(4.5rem, 7.5vw, 7rem);
    line-height: .99;
    letter-spacing: -.055em;
    font-weight: 600;
}

.cover-controls {
    margin-top: 3rem;
}

@media (max-width: 52rem) {
    .cover-inner {
        min-height: clamp(43rem, 91svh, 52rem);
        padding-block: 6rem 1.25rem;
    }
    .editorial-label { font-size: clamp(.6rem, 2.85vw, .72rem); }
    .cover-title { font-size: clamp(3rem, 15vw, 5rem); margin-block: 1rem; }
    .cover-photo {
        width: 100%;
        height: 74%;
        bottom: 0;
        mask-image: linear-gradient(transparent, black 44%);
    }
    .cover::before {
        background: linear-gradient(#191915 10%, #191915cc 52%, transparent 70%, #120e0bf2);
    }
    .cover-controls { margin-top: clamp(10rem, 26svh, 17rem); }
}
</style>
