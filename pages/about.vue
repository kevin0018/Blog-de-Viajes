<template>
    <PageBackdrop :photo="photo">
        <article class="about-letter mx-auto my-auto w-full max-w-[42rem] px-5 py-6 sm:px-12 sm:py-10">
            <p class="editorial-label text-spain-wine">{{ $t('about.kicker') }}</p>
            <h1 class="mt-3 text-[clamp(2.35rem,8vw,4rem)] font-bold leading-none tracking-[-.05em]">
                {{ $t('about.title') }}
                <em class="mt-2 block text-balance text-[clamp(1.25rem,3vw,1.875rem)] leading-tight tracking-tight text-spain-wine">{{ $t('about.role') }}</em>
            </h1>
            <p class="mt-4 text-pretty text-lg leading-snug sm:text-2xl">
                {{ $t('about.lead') }}
            </p>
            <p class="mt-3 text-pretty leading-snug text-spain-ink/90 sm:text-lg">
                {{ $t('about.ctaCopy', {count: destinations.length, durations: durationChoices}) }}
            </p>
            <div class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm min-[390px]:text-base sm:gap-x-7">
                <NuxtLink :to="localePath('/destinations')" class="inline-flex items-center gap-2 rounded-full bg-spain-red px-4 py-3.5 font-bold text-white hover:bg-spain-wine focus-visible:outline-spain-wine sm:px-5">
                    {{ $t('about.explore') }}
                    <Icon name="mdi:arrow-right" class="size-5"/>
                </NuxtLink>
                <NuxtLink :to="localePath('/contact')" class="inline-flex items-center gap-2 py-3 font-bold text-spain-wine underline underline-offset-4 hover:text-spain-ink focus-visible:outline-spain-wine">
                    {{ $t('about.contact') }}
                    <Icon name="mdi:arrow-top-right" class="hidden size-5 min-[375px]:block"/>
                </NuxtLink>
            </div>

            <section v-if="walk" class="mt-6 border-t border-spain-ink/25 pt-5 sm:mt-8 sm:pt-7">
                <p class="editorial-label text-spain-wine">{{ $t('blog.selection') }}</p>
                <h2 class="mt-2 text-balance text-2xl font-bold leading-tight text-spain-wine sm:text-3xl">{{ walk.titulo }}</h2>
                <p class="mt-2 text-pretty leading-relaxed text-spain-ink/90">{{ walk.resumen }}</p>
                <NuxtLink :to="localePath(`/blog/${walk.slug}`)" class="inline-flex items-center gap-3 border-b border-spain-wine py-3 font-bold text-spain-wine hover:text-spain-ink focus-visible:outline-spain-wine">
                    {{ $t('about.story') }} <Icon name="mdi:arrow-right" class="size-5"/>
                </NuxtLink>
            </section>
        </article>
    </PageBackdrop>
</template>

<script setup lang="ts">
import { toSiteUrl } from "~/utils/site";

definePageMeta({photoBackdrop: true});

const localePath = useLocalePath();
const {t} = useI18n();
const photo = computed(() => ({
    imagen: "assets/images/about.webp",
    alt: t("about.imageAlt"),
    autor: "Urban Vintage",
    creditoAutorUrl: "https://unsplash.com/es/@urban_vintage?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    creditoUnsplashUrl: "https://unsplash.com/es/fotos/fotografia-de-paisaje-de-montana-golpeada-por-los-rayos-del-sol-78A265wPiO4?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
}));
const {destinations, durationChoices, findArticle} = useTravelContent();
const walk = computed(() => findArticle("kyoto-beyond-the-torii"));

const title = computed(() => `${t("nav.about")} · ${t("brand")}`);
const description = computed(() => t("about.description"));

useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: toSiteUrl("assets/images/about.webp"),
    ogType: "website",
    twitterCard: "summary_large_image",
});

useJsonLd({
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: title.value,
    url: toSiteUrl(localePath("/about")),
    author: { "@type": "Person", name: "Kevin Hernández", url: "https://github.com/kevin0018" },
});
</script>

<style scoped>
.about-letter {
    background: var(--color-spain-paper);
    border: 1px solid rgb(255 255 255 / 55%);
}

@supports (backdrop-filter: blur(1px)) {
    .about-letter {
        background: rgb(250 247 238 / 80%);
        backdrop-filter: blur(10px);
    }
}

@media (prefers-reduced-transparency: reduce), (forced-colors: active) {
    .about-letter {
        background: var(--color-spain-paper);
        backdrop-filter: none;
    }
}
</style>
