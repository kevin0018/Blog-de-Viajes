<template>
    <article class="mx-auto max-w-[82rem] px-5 pb-16 pt-6 sm:px-8 lg:px-12">
        <NuxtLink :to="localePath('/destinations')" class="inline-flex items-center gap-2 py-2 text-sm font-semibold text-spain-red hover:underline">
            <Icon name="mdi:arrow-left" class="size-4"/>
            {{ $t('destinations.back') }}
        </NuxtLink>

        <div class="guide-cover">
            <header class="guide-story">
                <p class="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-spain-yellow">
                    <span aria-hidden="true" class="h-px w-9 bg-current"/>
                    {{ destination.pais }}
                </p>
                <h1 class="guide-title">{{ destination.nombre }}</h1>
                <p class="max-w-md text-lg leading-relaxed sm:text-xl">{{ destination.descripcion }}</p>
                <dl class="my-6 grid grid-cols-2 gap-4 border-y border-white/30 py-4">
                    <div>
                        <dt class="guide-label">{{ $t('destinations.idealStay') }}</dt>
                        <dd class="mt-1 font-bold">{{ destination.estancia }}</dd>
                    </div>
                    <div>
                        <dt class="guide-label">{{ $t('destinations.bestTime') }}</dt>
                        <dd class="mt-1 font-bold">{{ destination.mejorEpoca }}</dd>
                    </div>
                </dl>
                <a href="#itinerary" class="inline-flex min-h-12 items-center gap-3 self-start bg-spain-yellow px-5 font-semibold text-spain-ink hover:bg-spain-paper">
                    {{ $t('guide.plan') }} <Icon name="mdi:arrow-down" class="size-5"/>
                </a>
            </header>
            <figure class="guide-figure">
                <OptimizedImage
                    :src="baseURL + destination.imagen"
                    :alt="destination.alt"
                    :style="{objectPosition: destination.posicionImagen}"
                    width="960"
                    height="720"
                    fetchpriority="high"
                    class="absolute inset-0 size-full object-cover"
                />
                <figcaption class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/60 to-transparent px-5 pb-4 pt-10 text-sm text-white">
                    {{ $t('common.photoBy') }}
                    <a :href="destination.creditoAutorUrl" target="_blank" rel="noopener noreferrer" class="underline underline-offset-2">{{ destination.autor }}</a>
                    {{ $t('common.on') }}
                    <a :href="destination.creditoUnsplashUrl" target="_blank" rel="noopener noreferrer" class="underline underline-offset-2">Unsplash</a>
                </figcaption>
            </figure>
        </div>

        <section class="my-12 grid gap-6 border-t border-spain-sand pt-7 lg:my-16 lg:grid-cols-[1fr_2fr] lg:gap-12">
            <h2 class="max-w-sm text-4xl font-bold leading-tight text-spain-wine sm:text-5xl">{{ $t('guide.startingPoints') }}</h2>
            <ol>
                <li v-for="(plan, index) in destination.planes" :key="plan" class="grid grid-cols-[3rem_1fr] items-baseline gap-3 border-b border-spain-sand py-4 first:pt-0">
                    <span aria-hidden="true" class="font-display text-3xl italic text-spain-red">{{ String(index + 1).padStart(2, '0') }}</span>
                    <p class="text-lg leading-relaxed">{{ plan }}</p>
                </li>
            </ol>
        </section>

        <TripPlanner id="itinerary" class="scroll-mt-24" :destination="destination"/>
    </article>
</template>

<script setup lang="ts">
import { toSiteUrl } from "~/utils/site";

const route = useRoute();
const localePath = useLocalePath();
const {locale, t} = useI18n();
const { app: { baseURL } } = useRuntimeConfig();
const slug = Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug;
const {findDestination} = useTravelContent();
const initialDestination = findDestination(slug ?? "");

if (!initialDestination) {
    throw createError({ statusCode: 404, statusMessage: t("destinations.notFound") });
}
const destination = computed(() => findDestination(slug ?? "")!);

useSeoMeta({
    title: computed(() => `${destination.value.nombre} · ${locale.value === "en" ? "Travel Journal" : "Blog de Viajes"}`),
    description: computed(() => destination.value.descripcion),
    ogTitle: computed(() => locale.value === "en" ? `${destination.value.nombre} guide` : `Guía de ${destination.value.nombre}`),
    ogDescription: computed(() => destination.value.descripcion),
    ogImage: computed(() => toSiteUrl(destination.value.imagen)),
    ogType: "article",
    twitterCard: "summary_large_image",
});

useJsonLd([
    {
        "@context": "https://schema.org",
        "@type": "Place",
        name: destination.value!.nombre,
        description: destination.value!.descripcion,
        image: toSiteUrl(destination.value!.imagen),
        containedInPlace: { "@type": "Country", name: destination.value!.pais },
        url: toSiteUrl(`${locale.value === "en" ? "en/" : ""}destinations/${destination.value!.id}`),
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: t("nav.home"), item: toSiteUrl(locale.value === "en" ? "en" : "") },
            { "@type": "ListItem", position: 2, name: t("nav.destinations"), item: toSiteUrl(`${locale.value === "en" ? "en/" : ""}destinations`) },
            { "@type": "ListItem", position: 3, name: destination.value!.nombre, item: toSiteUrl(`${locale.value === "en" ? "en/" : ""}destinations/${destination.value!.id}`) },
        ],
    },
]);
</script>

<style scoped>
.guide-cover {
    display: grid;
    margin-top: 1rem;
    background: var(--color-spain-wine);
}
.guide-story {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    padding: clamp(1.5rem, 4vw, 4rem);
    color: var(--color-spain-paper);
}
.guide-title {
    margin: 1rem 0;
    font-size: clamp(3.4rem, 6.8vw, 6.5rem);
    font-weight: 700;
    line-height: .98;
    letter-spacing: -.055em;
}
.guide-label {
    color: var(--color-spain-yellow);
    font: 500 .72rem/1.5 var(--font-utility);
    text-transform: uppercase;
    letter-spacing: .06em;
}
.guide-figure { position: relative; min-height: clamp(18rem, 56vw, 28rem); }
@media (min-width: 56rem) {
    .guide-cover { grid-template-columns: 1fr 1.05fr; }
    .guide-figure { min-height: clamp(27rem, 35vw, 34rem); }
}
</style>
