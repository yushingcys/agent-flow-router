import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zFundSlugQueryParams } from "../../schema/fund-slug.ts";

/** GET /v1/funds/gps - a fund's General Partners. BILLING: 10 credits; a
 *  fund without GP data answers 404 and is free. */
export default defineEndpoint({
    meta: {
        displayName: "Get General Partner Profiles",
        summary:
            "Get the General Partners of a venture fund with roles and focus.",
        description: "Find out who to approach at a fund: its General " +
            "Partners with background, role and what each one personally " +
            "focuses on. Pass `gp_name` for one person.",
        docsUrl: "https://fundmomentum.vc/openapi.json",
        categories: ["funding-data"],
    },
    endpoint: "/funds/gps",
    request: { method: "GET", path: "/v1/funds/gps" },
    input: {
        schema: {
            queryParams: zFundSlugQueryParams.extend({
                gp_name: z.string().min(1).describe(
                    "Only the partner with this name.",
                ).optional(),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 10 },
        },
    },
});
