import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /topics/search */
export default defineEndpoint({
    meta: {
        displayName: "Search Topics",
        summary: "Find podcast discussion topics by name.",
        description:
            "Look up topics to get their tp_ ids and how often each comes up, " +
            "most relevant and recently active first.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/topics/search" },
    input: { schema: { queryParams: zQueryParams } },
});
