// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Company Ads (POST)",
        summary:
            "Fetches all ads currently running for a specific company from the Meta Ad Library.",
        description:
            "Fetches all ads currently running for a specific company from the Meta Ad Library. Use pageId to target the correct company. companyName is only a convenience: we look up the Page for you, which can select the wrong company and lead to inaccurate results. Each ad includes ad_archive_id, page_name, is_active, publisher_platform, and a snapshot with body, images, videos, and display_format. Supports filtering by country, media_type, date range, and language with cursor-based pagination. Both GET and POST are supported. If the cursor becomes too large after extensive pagination, use POST and send the same parameters in the JSON body.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/facebook/adLibrary/company/ads/post",
        categories: ["facebook"],
    },
    endpoint: "/v1/facebook/ad-library/company/ads/post",
    request: { method: "POST", path: "/v1/facebook/adLibrary/company/ads" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
