// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Search Top 30",
        summary:
            "Run a Google web search and get up to about 30 ranked organic results in one call, with true absolute positions rather than per-page numbering.",
        description:
            "Run a Google web search and get up to about 30 ranked organic results in one call, with true absolute positions rather than per-page numbering. Google now requires sign-in from page 4 of its results, so this reads its first three pages and results stop around position 30. One charge per call; when a backup source has to answer, the call costs more. Three pages take longer than one, often half a minute, so use google.search when you want the first page back in a second. To get Google's AI Overview, add aiOverview to requireFields: not every source can return it.",
        docsUrl: "https://getanyapi.com/api/google/search-100",
        categories: ["web-search"],
    },
    endpoint: "/google.search_100",
    request: { method: "POST", path: "/v1/run/google.search_100" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0015 },
            label: "request",
        },
    },
});
