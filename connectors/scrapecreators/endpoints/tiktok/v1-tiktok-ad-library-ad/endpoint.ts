// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: Ad Library Ad",
        summary: "Fetches one TikTok ad by ID or URL.",
        description:
            "Fetches one TikTok ad by ID or URL. It first checks Creative Center Top Ads (ads.tiktok.com), then TikTok's public transparency Ads Library (library.tiktok.com) when the ID is not a Top Ads material. Both sources return the same response shape. For public Ads Library ads, country_code also uses regions from the source's Location section, landing_page can use the source download link, and estimated_audience and location contain source-provided audience ranges when available. Video fields remain null when TikTok does not expose a creative URL.",
        docsUrl: "https://docs.scrapecreators.com/v1/tiktok/ad-library/ad",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/v1/tiktok/ad-library/ad" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
