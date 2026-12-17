// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Facebook Answers",
        summary:
            "Pass a public Facebook Answers topic URL to get the title, Meta AI summary, topic sections, cited post or comment excerpts and links, and related topics.",
        description:
            "Pass a public Facebook Answers topic URL to get the title, Meta AI summary, topic sections, cited post or comment excerpts and links, and related topics. The endpoint does not fetch full posts or comments. A successful request costs one credit; missing pages are not charged. The response example is shortened.",
        docsUrl: "https://docs.scrapecreators.com/v1/facebook/answers",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/v1/facebook/answers" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
