import { mountSuspended } from "@nuxt/test-utils/runtime";
import { describe, expect, it } from "vitest";
import { nextTick } from "vue";
import { useNuxtApp, useRouter } from "#app";
import TripPlanner from "~/components/TripPlanner.vue";
import { destinations } from "~/data/destinations";

describe("TripPlanner", () => {
    it("uses a shared URL restored after mount in preference to a saved itinerary", async () => {
        const app = useNuxtApp();
        const router = useRouter();
        const previousRoute = router.currentRoute.value.fullPath;
        const hydrating = app.isHydrating;
        const key = "blog-viajes:itinerary:london";
        localStorage.setItem(key, JSON.stringify({
            version: 1, destinationId: "london", days: 1, stopIds: ["borough-market"],
        }));
        app.isHydrating = true;
        try {
            const wrapper = await mountSuspended(TripPlanner, {
                props: { destination: destinations.find(city => city.id === "london")! },
                route: "/destinations/london",
            });
            await router.replace("/destinations/london?dias=5&paradas=greenwich,westminster#itinerary");
            app.isHydrating = false;
            await app.callHook("app:suspense:resolve");
            await nextTick();

            expect(wrapper.text()).toContain("2 paradas · 5 días");
            expect(wrapper.findAll("ol h3").map(title => title.text())).toEqual(["Greenwich", "Westminster"]);
            wrapper.unmount();
        } finally {
            app.isHydrating = hydrating;
            localStorage.removeItem(key);
            await router.replace(previousRoute);
        }
    });

    it("renders the destination plan and lets the user change its duration", async () => {
        const wrapper = await mountSuspended(TripPlanner, {
            props: { destination: destinations[3] },
        });

        expect(wrapper.text()).toContain("Diseña tu escapada a Londres");
        expect(wrapper.text()).toContain("3 paradas · 3 días");

        const fiveDaysButton = wrapper.findAll("button").find((button) => button.text().includes("5 días"));
        expect(fiveDaysButton).toBeDefined();
        await fiveDaysButton!.trigger("click");

        expect(wrapper.text()).toContain("5 paradas · 5 días");
    });
});
