import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /companies/trending */
export default defineEndpoint({
    meta: {
        displayName: "List Trending Companies",
        summary:
            "Rank public companies by how fast their podcast mentions are " +
            "rising.",
        description:
            "Mention volume in the window against the window before it. ETFs, " +
            "delisted issuers and mentions inside ad reads are left out.",
        categories: ["podcasts", "equities"],
    },
    request: { method: "GET", path: "/companies/trending" },
    input: { schema: { queryParams: zQueryParams } },
});
