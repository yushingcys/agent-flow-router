// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators LinkedIn: Search Jobs",
        summary:
            "Searches LinkedIn's native public guest jobs listings without login.",
        description:
            "Searches LinkedIn's native public guest jobs listings without login. Returns job cards, not full descriptions or application details. Job type, experience level and remote/hybrid/on-site filters are unavailable on this public source; job_type, experience_level and work_type return an uncharged 400 instead of silently ignoring them. Keyword and location matching follow LinkedIn's recommendations and may include loose or nearby matches. date_posted requests LinkedIn's rolling time filter; returned dates have day precision. One credit is charged per populated page; empty pages return 404 with jobs: [], cursor: null and no charge. Upstream failures return an uncharged 500. Keep the same query and filters when passing cursor. Page size varies; a non-null cursor is an offset to try, not a guarantee of more results. Stop on null or the terminal 404. Offsets are capped at 990; ranked results can change or overlap between requests.",
        docsUrl: "https://docs.scrapecreators.com/v1/linkedin/search/jobs",
        categories: ["linkedin", "jobs"],
    },
    request: { method: "GET", path: "/v1/linkedin/search/jobs" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
