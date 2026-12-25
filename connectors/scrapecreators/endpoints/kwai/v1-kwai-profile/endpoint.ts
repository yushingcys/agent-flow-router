// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Kwai: Profile",
        summary:
            "Fetches public Kwai profile data including username, bio, avatar, verification status, gender, and public counts.",
        description:
            "Fetches public Kwai profile data including username, bio, avatar, verification status, gender, and public counts. Uses Kwai's public web API endpoint, not HTML scraping.",
        docsUrl: "https://docs.scrapecreators.com/v1/kwai/profile",
        categories: ["kwai"],
    },
    request: { method: "GET", path: "/v1/kwai/profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
