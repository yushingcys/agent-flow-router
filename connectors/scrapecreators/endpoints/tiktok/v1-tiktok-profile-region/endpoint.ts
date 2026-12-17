// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: Profile Region",
        summary:
            "Returns the TikTok region code for a public profile, like `US` for United States or `MX` for Mexico.",
        description:
            "Returns the TikTok region code for a public profile, like `US` for United States or `MX` for Mexico.",
        docsUrl: "https://docs.scrapecreators.com/v1/tiktok/profile/region",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/v1/tiktok/profile/region" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
