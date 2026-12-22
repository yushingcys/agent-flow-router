import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zFundSlugQueryParams } from "../../schema/fund-slug.ts";

/** GET /v1/funds/detail - one fund's profile. BILLING: 1 credit; an
 *  unknown slug answers 404 and is free. */
export default defineEndpoint({
    meta: {
        displayName: "Get Venture Fund",
        summary: "Get one venture fund's full profile and latest close.",
        description: "Get a fund's profile by slug: focus, size, stages, " +
            "website, the latest close with date, amount and source URL, " +
            "and where each field came from and when it was last verified.",
        docsUrl: "https://fundmomentum.vc/openapi.json",
        categories: ["funding-data"],
    },
    endpoint: "/funds/detail",
    request: { method: "GET", path: "/v1/funds/detail" },
    input: { schema: { queryParams: zFundSlugQueryParams } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
