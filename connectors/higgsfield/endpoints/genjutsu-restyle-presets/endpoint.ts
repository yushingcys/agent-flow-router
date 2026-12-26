import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "Higgsfield Genjutsu Styles",
        summary: "List the visual styles Genjutsu Restyle can apply.",
        description: "Every selectable style with its id, name and preview " +
            "image. Pass items[].id to Genjutsu Restyle as preset_id. Free.",
        docsUrl: "https://docs.higgsfield.ai/docs/models/genjutsu/restyle",
        categories: ["video-generation"],
        notes: [
            "The catalog changes: look a style up before using a saved id.",
        ],
    },
    request: {
        method: "GET",
        path: "/models/higgsfield/genjutsu/restyle/v1.0/presets",
    },
    lifecycle: {
        // synchronous: the plain relay, not the provider's quote and submit
        start: async ({ utils }) => {
            const res = await utils.request();
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
