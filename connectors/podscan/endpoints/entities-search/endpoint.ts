import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /entities/search */
export default defineEndpoint({
    meta: {
        displayName: "Search People and Brands",
        summary:
            "Find people and organizations that appear on podcasts as hosts, " +
            "guests or sponsors.",
        description:
            "Search by name, company, occupation or industry and get en_ ids " +
            "with appearance counts per role.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/entities/search" },
    input: { schema: { queryParams: zQueryParams } },
});
