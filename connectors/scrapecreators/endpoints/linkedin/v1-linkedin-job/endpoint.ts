// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators LinkedIn: Job Details",
        summary: "Fetches one job from LinkedIn's public guest listings.",
        description:
            "Fetches one job from LinkedIn's public guest listings. Pass the job URL returned by LinkedIn Jobs Search or a LinkedIn /jobs/view/ permalink. The response includes the full public description as plain text (the example below is shortened). Fields LinkedIn does not expose are null; date_posted is never estimated from posted_time_ago. accepting_applications reflects LinkedIn's public Apply or closed marker and may be null. A closed listing can still return details while publicly visible. A populated response costs 1 credit; invalid URLs return 400, unavailable listings return 404, and upstream retrieval failures return 500, all without a charge.",
        docsUrl: "https://docs.scrapecreators.com/v1/linkedin/job",
        categories: ["linkedin", "jobs"],
    },
    request: { method: "GET", path: "/v1/linkedin/job" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
