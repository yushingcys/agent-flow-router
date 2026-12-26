import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /publishers/{publisherId} */
export default defineEndpoint({
    meta: {
        displayName: "Get Podcast Publisher",
        summary: "Get a podcast network's profile, contact and audience stats.",
        description:
            "Name, description, website and totals for one pb_ id, optionally " +
            "with its shows.",
        categories: ["podcasts"],
        notes: [
            "A merged id answers with the surviving publisher and an " +
            "`alias_followed` list: store the new id.",
        ],
    },
    request: { method: "GET", path: "/publishers/{publisherId}" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
