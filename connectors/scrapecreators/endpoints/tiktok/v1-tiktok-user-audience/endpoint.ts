// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: User's Audience Demographics",
        summary:
            "Retrieves audience demographic data for a TikTok user, showing where their followers are located by country.",
        description:
            "Retrieves audience demographic data for a TikTok user, showing where their followers are located by country. Returns `audienceLocations`, an array of objects each containing `country`, `countryCode`, `count`, and `percentage`. Costs 26 credits per request. Get the audience demographics of a TikTok user. Right now you can only get the audience countries. 🚨 Costs 26 credits per request.",
        docsUrl: "https://docs.scrapecreators.com/v1/tiktok/user/audience",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/v1/tiktok/user/audience" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 26 },
        },
    },
});
