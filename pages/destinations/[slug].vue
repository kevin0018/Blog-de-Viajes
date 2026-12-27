<template>
    <article class="mx-auto max-w-[90rem] px-[clamp(1.25rem,5vw,5rem)] pb-16">
        <NuxtLink :to="localePath('/destinations')" class="my-4 inline-flex items-center gap-2 py-2 font-bold text-spain-red hover:text-spain-wine focus-visible:outline-spain-wine">
            <Icon name="mdi:arrow-left" class="size-5"/>
            {{ $t('destinations.back') }}
        </NuxtLink>

        <header class="grid items-center gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-x-[7%] md:gap-y-0">
            <div class="self-end">
                <p class="editorial-label">{{ destination.pais }}</p>
                <h1 class="guide-title">{{ destination.nombre }}</h1>
                <p class="max-w-lg text-pretty text-lg leading-relaxed text-spain-ink/80 sm:text-xl lg:text-2xl">
                    {{ destination.descripcion }}
                </p>
            </div>

            <figure class="relative md:col-start-2 md:row-span-2 md:row-start-1">
                <OptimizedImage
                    :src="baseURL + destination.imagen"
                    :alt="destination.alt"
                    :style="{objectPosition: destination.posicionImagen}"
                    width="640" height="640" fetchpriority="high" decoding="async"
                    sizes="(min-width: 90rem) 39rem, (min-width: 48rem) 43vw, 100vw"
                    class="aspect-[6/5] w-full object-cover md:aspect-[4/5] lg:aspect-square"
                />
                <JournalStamp class="postal-mark absolute text-spain-red"/>
                <figcaption class="mt-2 text-right text-spain-ink/70">
                    <PhotoCredit :photo="destination"/>
                </figcaption>
            </figure>

            <div class="self-start md:mt-8">
                <GuideFacts :destination="destination" class="text-lg"/>
                <a href="#itinerary" class="mt-7 inline-flex items-center gap-4 rounded-full bg-spain-red px-6 py-3.5 font-bold text-white hover:bg-spain-wine focus-visible:outline-spain-wine">
                    <Icon name="mdi:map-marker-path" class="size-5"/>
                    {{ $t('guide.plan') }}
                    <Icon name="mdi:arrow-down" class="size-5"/>
                </a>
            </div>
        </header>

        <section class="my-10 grid items-start gap-6 border-t border-spain-sand pt-9 md:my-16 md:grid-cols-[2fr_3fr] md:gap-12 lg:pt-14">
            <h2 class="text-balance text-4xl font-bold leading-[1.05] text-spain-wine lg:text-6xl">{{ $t('guide.startingPoints') }}</h2>
            <GuidePlans :plans="destination.planes" class="divide-y divide-spain-sand text-lg sm:text-xl [&>li]:py-5 [&>li:first-child]:pt-0 [&>li:last-child]:pb-0"/>
        </section>

        <TripPlanner id="itinerary" tabindex="-1" class="scroll-mt-24 focus-visible:outline-spain-wine" :destination="destination"/>

        <aside v-if="story" class="mt-12 border-t border-spain-sand pt-8 lg:mt-16">
            <NuxtLink :to="localePath(`/blog/${story.slug}`)" class="group grid items-center gap-4 focus-visible:outline-spain-wine lg:grid-cols-[minmax(17rem,2fr)_3fr_auto] lg:gap-10">
                <div>
                    <p class="editorial-label">{{ $t('blog.selection') }}</p>
                    <h2 class="mt-4 text-balance text-3xl font-bold leading-tight group-hover:text-spain-red sm:text-4xl">{{ story.titulo }}</h2>
                </div>
                <p class="max-w-xl text-pretty text-lg leading-relaxed text-spain-ink/80">{{ story.resumen }}</p>
                <span class="inline-flex items-center gap-2 font-bold text-spain-red">
                    {{ $t('common.readMore') }} <Icon name="mdi:arrow-right" class="size-5"/>
                </span>
            </NuxtLink>
        </aside>
    </article>
</template>

<script setup lang="ts">
import { toSiteUrl } from "~/utils/site";

const route = useRoute();
const localePath = useLocalePath();
const {locale, t} = useI18n();
const { app: { baseURL } } = useRuntimeConfig();
const slug = Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug;
const {articles, findDestination} = useTravelContent();
const initialDestination = findDestination(slug ?? "");

if (!initialDestination) {
    throw createError({ statusCode: 404, statusMessage: t("destinations.notFound") });
}
const destination = computed(() => findDestination(slug ?? "")!);

const story = computed(() => articles.value.find(post => post.destinationId === destination.value.id));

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
.guide-title {
    margin: 1.25rem 0;
    font-size: clamp(2.7rem, 14vw, 6rem);
    font-weight: 700;
    line-height: .98;
    letter-spacing: -.055em;
    text-wrap: balance;
}
.postal-mark {
    width: clamp(6rem, 11vw, 10rem);
    left: -1rem;
    bottom: 3rem;
    transform: rotate(-10deg);
    background: radial-gradient(circle closest-side at 32% 50%, var(--color-spain-paper) 98%, transparent);
}
@media (min-width: 48rem) {
    .guide-title { font-size: clamp(3rem, 6.7vw, 6.25rem); }
    .postal-mark { left: -11%; bottom: 12%; }
}
</style>
