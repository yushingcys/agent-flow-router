// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Search",
        summary:
            "Searches the Meta Ad Library by keyword and returns matching ads.",
        description:
            "Searches the Meta Ad Library by keyword and returns matching ads. Supports filtering by language with a 2-letter code such as EN or ES. Each result includes ad_archive_id, page_name, is_active, publisher_platform, and a snapshot with body text, images, videos, and cta_text. Both GET and POST are supported. Use GET for normal requests. If the cursor becomes too large after extensive pagination, use POST and send the same parameters in the JSON body.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/facebook/adLibrary/search/ads",
        categories: ["facebook"],
    },
    endpoint: "/v1/facebook/ad-library/search/ads",
    request: { method: "GET", path: "/v1/facebook/adLibrary/search/ads" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
