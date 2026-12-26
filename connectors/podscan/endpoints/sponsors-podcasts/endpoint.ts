import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /sponsors/{sponsor}/podcasts */
export default defineEndpoint({
    meta: {
        displayName: "List Sponsored Podcasts",
        summary:
            "List the podcasts a brand sponsors, with episode counts and dates.",
        description:
            "Every show where the brand was heard as a sponsor. Set a window to " +
            "see current deals instead of the full history.",
        categories: ["podcasts", "ads"],
        notes: [
            "`is_active` always means sponsored in the last 90 days, whatever " +
            "window you ask for.",
        ],
    },
    request: { method: "GET", path: "/sponsors/{sponsor}/podcasts" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
