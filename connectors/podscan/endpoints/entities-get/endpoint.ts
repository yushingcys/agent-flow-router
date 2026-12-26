import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /entities/{entityId} */
export default defineEndpoint({
    meta: {
        displayName: "Get Person or Brand",
        summary:
            "Get a person or organization with its podcast appearance stats.",
        description:
            "Company, occupation, industry, social links and appearance counts " +
            "for one en_ id, optionally with its latest appearances.",
        categories: ["podcasts"],
        notes: [
            "A merged id answers with the surviving record and an " +
            "`alias_followed` list: store the new id.",
        ],
    },
    request: { method: "GET", path: "/entities/{entityId}" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
