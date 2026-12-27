<template>
    <article class="group relative isolate flex min-w-0 flex-col overflow-hidden bg-spain-ink text-white">
        <OptimizedImage
            :src="baseURL + post.imagen" :alt="post.alt"
            :loading="featured ? 'eager' : 'lazy'" :fetchpriority="featured ? 'high' : 'auto'"
            :sizes="featured ? '(min-width: 64rem) 58vw, 100vw' : '(min-width: 48rem) 50vw, 100vw'"
            width="960" height="720" decoding="async"
            class="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
        />
        <div class="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/55 to-black/5"/>
        <div class="flex flex-1 flex-col items-start justify-end p-6 sm:p-8" :class="featured ? 'lg:p-12' : ''">
            <span v-if="featured" class="mb-auto bg-spain-yellow px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-spain-ink">
                {{ $t('blog.featured') }}
            </span>
            <p
                class="bg-black/70 px-2 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-spain-yellow"
                :class="labelAtTop ? 'mb-auto' : 'mt-8'"
            >
                {{ city ? city.nombre + ' · ' : '' }}{{ post.categoria }}
            </p>
            <h2
                class="max-w-[19em] text-balance font-bold leading-[1.04]"
                :class="[labelAtTop ? 'mt-10' : 'mt-3', featured ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl']"
            >
                <NuxtLink :to="localePath(`/blog/${post.slug}`)" class="after:absolute after:inset-0 focus-visible:after:outline-4 focus-visible:after:-outline-offset-4 focus-visible:after:outline-spain-yellow">
                    {{ post.titulo }}
                </NuxtLink>
            </h2>
            <p v-if="featured" class="mt-4 max-w-lg text-pretty leading-relaxed text-white/90 sm:text-lg">{{ post.resumen }}</p>
            <div class="mt-6 flex w-full flex-wrap items-center justify-between gap-2">
                <PhotoCredit :photo="post" class="relative text-white/90"/>
                <span aria-hidden="true" class="pointer-events-none inline-flex items-center gap-2 font-bold">
                    <span v-if="featured">{{ $t('common.readMore') }}</span>
                    <Icon name="mdi:arrow-top-right" class="size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/>
                </span>
            </div>
        </div>
    </article>
</template>

<script setup lang="ts">
import type { TravelArticle } from "~/types/article";

const props = defineProps<{ post: TravelArticle; featured?: boolean; labelAtTop?: boolean }>();
const { app: { baseURL } } = useRuntimeConfig();
const localePath = useLocalePath();
const { findDestination } = useTravelContent();
const city = computed(() => props.post.destinationId && findDestination(props.post.destinationId));
</script>
