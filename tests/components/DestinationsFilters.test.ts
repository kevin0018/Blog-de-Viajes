import { mountSuspended } from "@nuxt/test-utils/runtime";
import { describe, expect, it } from "vitest";
import { destinations } from "~/data/destinations";
import DestinationsPage from "~/pages/destinations/index.vue";

describe("destination filters", () => {
    it("shows a recoverable empty state for a combination without matches", async () => {
        const wrapper = await mountSuspended(DestinationsPage);

        expect(wrapper.text()).toContain(`${destinations.length} destinos encontrados`);

        const budgetSelect = wrapper.findAll("select")[2]!;
        await budgetSelect.setValue("contenido");
        expect(wrapper.text()).toContain("Marrakech");
        await wrapper.findAll("select")[1]!.setValue("invierno");

        expect(wrapper.text()).toContain("No hay una postal con esa combinación");
        expect(wrapper.text()).toContain("0 destinos encontrados");

        await wrapper.get("button:not([disabled])").trigger("click");
        expect(wrapper.text()).toContain(`${destinations.length} destinos encontrados`);
    });
});
