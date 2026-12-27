<template>
    <span class="text-xs leading-relaxed">
        {{ $t('common.photoBy') }}
        <a :href="photo.creditoAutorUrl" target="_blank" rel="noopener noreferrer" class="underline underline-offset-2">{{ photo.autor }}</a>
        {{ $t('common.on') }}
        <a :href="photo.creditoUnsplashUrl" target="_blank" rel="noopener noreferrer" class="underline underline-offset-2">Unsplash</a>
    </span>
</template>

<script setup lang="ts">
import type { Destination } from "~/types/destination";

defineProps<{ photo: Pick<Destination, "autor" | "creditoAutorUrl" | "creditoUnsplashUrl"> }>();
</script>
