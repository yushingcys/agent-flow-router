// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators GitHub: Activity",
        summary:
            "Retrieves GitHub profile contribution activity for a user from the public profile activity timeline.",
        description:
            "Retrieves GitHub profile contribution activity for a user from the public profile activity timeline. Defaults to the current year when year is not provided. Results come back one month at a time in the activity array. Pass cursor from the previous response to page backward through the year.",
        docsUrl: "https://docs.scrapecreators.com/v1/github/user/activity",
        categories: ["github"],
    },
    request: { method: "GET", path: "/v1/github/user/activity" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
