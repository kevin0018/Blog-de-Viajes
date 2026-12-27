<template>
    <section class="grid border-t-4 border-spain-yellow bg-spain-surface lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <header class="bg-spain-ink px-5 py-8 text-white sm:p-9 lg:p-[clamp(1.75rem,3vw,3rem)]">
            <h2 class="text-balance text-3xl font-bold leading-[1.1] sm:text-[clamp(2rem,3.4vw,3.25rem)]">
                {{ $t('planner.title', {name: destination.nombre}) }}
            </h2>
            <p class="mt-5 max-w-md leading-7 text-white/70">
                {{ $t('planner.copy') }}
            </p>

            <fieldset class="mt-8">
                <legend class="font-mono text-xs font-semibold uppercase tracking-wider text-white/60">
                    {{ $t('planner.duration') }}
                </legend>
                <div class="mt-3 flex flex-wrap gap-2">
                    <button
                        v-for="duration in durations"
                        :key="duration"
                        type="button"
                        :aria-pressed="days === duration"
                        class="min-h-11 rounded-full border px-3 py-2 font-semibold sm:px-4 transition-colors"
                        :class="days === duration
                            ? 'border-spain-yellow bg-spain-yellow text-spain-ink'
                            : 'border-white/25 text-white hover:border-white/60'"
                        @click="setDays(duration)"
                    >
                        {{ duration }} {{ duration === 1 ? $t('planner.day') : $t('planner.days') }}
                    </button>
                </div>
            </fieldset>

            <div class="mt-7 flex flex-wrap gap-3">
                <button
                    type="button"
                    class="inline-flex items-center gap-2 rounded-full bg-spain-yellow px-4 py-3 font-bold text-spain-ink transition-colors hover:bg-spain-paper"
                    @click="shareItinerary"
                >
                    <Icon name="mdi:link-variant" class="h-5 w-5"/>
                    {{ $t('planner.copyLink') }}
                </button>
                <button
                    type="button"
                    class="rounded-full border border-white/25 px-4 py-3 font-semibold text-white transition-colors hover:border-white/60"
                    @click="resetItinerary"
                >
                    {{ $t('planner.reset') }}
                </button>
            </div>
            <p aria-live="polite" class="mt-3 text-sm text-spain-yellow empty:mt-0">
                <template v-if="shareStatus === 'copied'">{{ $t('planner.copied') }}</template>
                <template v-else-if="shareStatus === 'error'">{{ $t('planner.copyError') }}</template>
            </p>
        </header>

        <div class="border border-t-0 border-spain-sand px-4 py-7 sm:p-9 lg:border-l-0">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-spain-sand pb-4">
                <p class="editorial-label">{{ $t('planner.route') }}</p>
                <p aria-live="polite" class="font-bold">
                    {{ selectedStops.length }} {{ $t(selectedStops.length === 1 ? 'planner.stop' : 'planner.stops') }} · {{ days }} {{ $t(days === 1 ? 'planner.day' : 'planner.days') }}
                </p>
            </div>

            <ol v-if="selectedStops.length" class="mt-6">
                <li
                    v-for="(stop, index) in selectedStops"
                    :key="stop.id"
                    class="route-stop relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 pb-5 last:pb-0 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-x-5 sm:pb-7"
                >
                    <span class="relative grid size-9 place-items-center rounded-full bg-spain-wine text-white font-mono text-sm font-bold">
                        {{ index + 1 }}
                    </span>
                    <div class="min-w-0">
                        <h3 class="text-xl font-bold">{{ stop.title }}</h3>
                        <p class="mt-1 text-pretty leading-6 text-spain-ink/75">{{ stop.description }}</p>
                    </div>
                    <div class="col-start-2 flex sm:col-start-3">
                        <button
                            type="button"
                            :disabled="index === 0"
                            :aria-label="$t('planner.moveUp', {name: stop.title})"
                            class="grid size-11 place-items-center rounded-full focus-visible:outline-spain-wine text-spain-wine transition-colors hover:bg-spain-yellow/25 disabled:cursor-not-allowed disabled:opacity-25"
                            @click="moveStop(index, -1)"
                        >
                            <Icon name="mdi:arrow-up" class="h-5 w-5"/>
                        </button>
                        <button
                            type="button"
                            :disabled="index === selectedStops.length - 1"
                            :aria-label="$t('planner.moveDown', {name: stop.title})"
                            class="grid size-11 place-items-center rounded-full focus-visible:outline-spain-wine text-spain-wine transition-colors hover:bg-spain-yellow/25 disabled:cursor-not-allowed disabled:opacity-25"
                            @click="moveStop(index, 1)"
                        >
                            <Icon name="mdi:arrow-down" class="h-5 w-5"/>
                        </button>
                        <button
                            type="button"
                            :aria-label="$t('planner.remove', {name: stop.title})"
                            class="grid size-11 place-items-center rounded-full focus-visible:outline-spain-wine text-spain-red transition-colors hover:bg-spain-red/10"
                            @click="removeStop(stop.id)"
                        >
                            <Icon name="mdi:close" class="h-5 w-5"/>
                        </button>
                    </div>
                </li>
            </ol>

            <div v-else class="py-8 text-center">
                <Icon name="mdi:map-marker-off-outline" class="mx-auto size-8 text-spain-red"/>
                <p class="mt-3 font-semibold">{{ $t('planner.empty') }}</p>
                <p class="mt-1 text-sm text-spain-ink/70">{{ $t('planner.emptyCopy') }}</p>
            </div>

            <div v-if="suggestedStops.length" class="mt-7 border-t border-spain-sand pt-5">
                <h3 class="text-xl font-bold">
                    {{ $t('planner.ideas') }}
                </h3>
                <div class="mt-3 flex flex-wrap gap-2">
                    <button
                        v-for="stop in suggestedStops"
                        :key="stop.id"
                        type="button"
                        class="inline-flex min-h-11 items-center gap-2 rounded-full border border-spain-sand px-4 py-2 font-semibold text-spain-wine transition-colors hover:border-spain-red focus-visible:outline-spain-wine"
                        @click="addStop(stop.id)"
                    >
                        <Icon name="mdi:plus" class="h-4 w-4"/>
                        {{ stop.title }}
                    </button>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import type { Destination } from "~/types/destination";
import type { TripDuration } from "~/types/itinerary";

const props = defineProps<{ destination: Destination }>();
const durations: readonly TripDuration[] = [1, 3, 5];

const {
    days,
    selectedStops,
    suggestedStops,
    shareStatus,
    setDays,
    addStop,
    removeStop,
    moveStop,
    resetItinerary,
    shareItinerary,
} = useItinerary(props.destination.id, props.destination.stops);
</script>

<style scoped>
.route-stop:not(:last-child)::before {
    content: "";
    position: absolute;
    top: 1.125rem;
    bottom: -1.125rem;
    left: 1.125rem;
    border-left: 2px dotted var(--color-spain-red);
}
</style>
