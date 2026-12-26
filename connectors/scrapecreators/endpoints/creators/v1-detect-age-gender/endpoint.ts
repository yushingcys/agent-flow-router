// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Creators: Get Age and Gender",
        summary:
            "Uses AI to analyze a creator's profile photo and estimate their age and gender.",
        description:
            "Uses AI to analyze a creator's profile photo and estimate their age and gender. Returns ageRange with low and high bounds, gender, and a confidence score for the gender prediction. The profile photo must contain a clear, visible face for accurate results.",
        docsUrl: "https://docs.scrapecreators.com/v1/detect-age-gender",
        categories: ["people-enrichment"],
    },
    request: { method: "GET", path: "/v1/detect-age-gender" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
