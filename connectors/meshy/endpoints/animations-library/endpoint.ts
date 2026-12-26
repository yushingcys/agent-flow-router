import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zAnimationsLibraryQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Animation Library",
        summary:
            "List the preset character animations with their ids and GIF previews.",
        description: "Find the action_id to pass to Animate Character. " +
            "Filter by text, category or subcategory. Each entry names the " +
            "rig type it plays on (biped or quadruped) and links a GIF " +
            "preview. Free.",
        docsUrl: "https://docs.meshy.ai/api/v2/animation",
        categories: ["3d-generation"],
        notes: [
            "The answer is one unpaged list; without a filter it is the " +
            "whole library.",
        ],
    },
    request: { method: "GET", path: "/v2/animations/library" },
    input: { schema: { queryParams: zAnimationsLibraryQuery } },
    lifecycle: {
        // synchronous: the plain relay, not the provider's task submit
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
