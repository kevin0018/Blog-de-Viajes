<template>
    <article class="mx-auto max-w-[90rem] px-[clamp(1.25rem,5vw,5rem)] py-8 sm:py-12 lg:py-[clamp(3rem,6vh,5rem)]">
        <header class="grid items-center gap-8 md:grid-cols-[1fr_1.1fr] lg:gap-[6%]">
            <div>
                <p class="editorial-label">{{ $t('about.kicker') }}</p>
                <h1 class="mt-4 text-[clamp(3rem,6vw,5.75rem)] font-bold leading-none tracking-[-.05em]">{{ $t('about.title') }}</h1>
                <p class="mt-5 max-w-xl text-pretty text-xl leading-snug lg:text-2xl">
                    {{ $t('about.lead') }}
                </p>
                <p class="mt-4 max-w-lg text-pretty leading-relaxed text-spain-ink/80 lg:text-lg">
                    {{ $t('about.ctaCopy', {count: destinations.length}) }}
                </p>
                <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm min-[360px]:text-base lg:gap-x-7">
                    <NuxtLink :to="localePath('/destinations')" class="inline-flex items-center gap-3 rounded-full bg-spain-red px-5 py-3.5 font-bold text-white hover:bg-spain-wine focus-visible:outline-spain-wine">
                        {{ $t('about.explore') }}
                        <Icon name="mdi:arrow-right" class="size-5"/>
                    </NuxtLink>
                    <NuxtLink :to="localePath('/contact')" class="inline-flex items-center gap-2 py-3 font-bold text-spain-red hover:text-spain-wine focus-visible:outline-spain-wine">
                        {{ $t('about.contact') }}
                        <Icon name="mdi:arrow-top-right" class="hidden size-5 min-[360px]:block"/>
                    </NuxtLink>
                </div>
            </div>

            <figure>
                <AboutPhoto
                    :alt="$t('about.imageAlt')" fetchpriority="high"
                    sizes="(min-width: 90rem) 40rem, (min-width: 48rem) 45vw, 90vw"
                    class="aspect-[3/2] max-h-[28rem] w-full object-cover object-[50%_62%] md:aspect-[6/5] lg:aspect-[3/2]"
                />
                <figcaption class="mt-2 text-right text-xs text-spain-ink/75">
                    {{ $t('common.photoBy') }}
                    <a href="https://unsplash.com/es/@urban_vintage" target="_blank" rel="noopener noreferrer" class="underline underline-offset-2 hover:text-spain-red">Urban Vintage</a>
                    {{ $t('common.on') }} Unsplash
                </figcaption>
            </figure>
        </header>

        <section v-if="walk" class="mt-9 grid items-center gap-5 border-t border-spain-sand pt-8 sm:grid-cols-[1fr_auto] lg:mt-12 lg:grid-cols-[auto_1fr_auto] lg:gap-10">
            <figure class="hidden lg:block">
                <OptimizedImage :src="baseURL + walk.imagen" :alt="walk.alt" width="240" height="144" sizes="15rem" loading="lazy" decoding="async" class="h-36 w-60 object-cover"/>
                <figcaption class="mt-1 text-spain-ink/70"><PhotoCredit :photo="walk"/></figcaption>
            </figure>
            <div>
                <p class="editorial-label">{{ $t('blog.selection') }}</p>
                <h2 class="mt-3 text-balance text-3xl font-bold leading-tight text-spain-wine xl:text-4xl">{{ walk.titulo }}</h2>
                <p class="mt-2 max-w-xl text-pretty leading-relaxed text-spain-ink/80">{{ walk.resumen }}</p>
            </div>
            <NuxtLink :to="localePath(`/blog/${walk.slug}`)" class="inline-flex items-center gap-3 justify-self-start border-b border-spain-red py-3 font-bold text-spain-red hover:text-spain-wine focus-visible:outline-spain-wine">
                {{ $t('about.story') }} <Icon name="mdi:arrow-right" class="size-5"/>
            </NuxtLink>
        </section>
    </article>
</template>

<script setup lang="ts">
import { toSiteUrl } from "~/utils/site";

const localePath = useLocalePath();
const {t} = useI18n();
const {app: {baseURL}} = useRuntimeConfig();
const {destinations, findArticle} = useTravelContent();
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
