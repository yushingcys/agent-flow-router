import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /companies */
export default defineEndpoint({
    meta: {
        displayName: "Find Public Companies",
        summary:
            "Look up public companies tracked in podcast mentions, by name or " +
            "ticker.",
        description:
            "Resolve a name or ticker to a company id for the other company " +
            "endpoints. Delisted issuers stay listed.",
        categories: ["podcasts", "equities"],
    },
    request: { method: "GET", path: "/companies" },
    input: { schema: { queryParams: zQueryParams } },
});
