import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zStartupMatchBody } from "./schema/inputs.ts";

/** POST /v1/match - ten best-fit funds for a startup. BILLING: 25 credits.
 *  Takes 3 to 10 seconds. */
export default defineEndpoint({
    meta: {
        displayName: "Match Startup to Funds",
        summary:
            "Match a startup description to the ten venture funds that fit its round best.",
        description: "Describe a startup in a sentence or two and get the " +
            "ten best-fit funds that are deploying now, each with a score, " +
            "the reason it fits, fund size, latest close and slug.",
        docsUrl: "https://fundmomentum.vc/openapi.json",
        categories: ["funding-data"],
        notes: [
            "Matches are AI-generated suggestions, not investment advice.",
            "When you already know the stage, country and industry, the fund " +
            "search costs less.",
        ],
    },
    endpoint: "/match",
    request: { method: "POST", path: "/v1/match" },
    timeouts: { requestMs: 60_000, runMs: 70_000 },
    input: { schema: { body: zStartupMatchBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 25 },
        },
    },
});
