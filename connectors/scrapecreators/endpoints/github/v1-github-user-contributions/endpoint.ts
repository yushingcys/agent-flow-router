// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators GitHub: Contributions",
        summary:
            "Retrieves the public GitHub contribution graph for a user and year, including total contributions and daily contribution counts/intensity.",
        description:
            "Retrieves the public GitHub contribution graph for a user and year, including total contributions and daily contribution counts/intensity. Pass github handle, or a full GitHub profile url. Defaults to the current year when year is not provided.",
        docsUrl: "https://docs.scrapecreators.com/v1/github/user/contributions",
        categories: ["github"],
    },
    request: { method: "GET", path: "/v1/github/user/contributions" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
