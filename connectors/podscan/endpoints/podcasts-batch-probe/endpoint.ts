import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /podcasts/batch-probe */
export default defineEndpoint({
    meta: {
        displayName: "Check Podcasts for New Episodes",
        summary:
            "Get the latest matching episode id for up to 100 podcasts in one " +
            "call.",
        description:
            "A cheap poll: for each podcast, the newest finished episode that " +
            "has the guests, hosts or sponsors you ask for, or null.",
        categories: ["podcasts"],
    },
    request: { method: "POST", path: "/podcasts/batch-probe" },
    input: { schema: { body: zBody } },
});
