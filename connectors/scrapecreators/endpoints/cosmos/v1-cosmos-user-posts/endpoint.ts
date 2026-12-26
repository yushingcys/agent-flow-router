// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Cosmos: User Posts",
        summary: "Get the public posts saved to a Cosmos user profile.",
        description:
            "Get the public posts saved to a Cosmos user profile. Public data only. One credit per successful request, including successful empty results. Keep the cursor unchanged and stop when has_more is false. Sending cursor=null returns end_of_pagination: true and costs zero credits.",
        docsUrl: "https://docs.scrapecreators.com/v1/cosmos/user/posts",
        categories: ["cosmos"],
    },
    request: { method: "GET", path: "/v1/cosmos/user/posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
