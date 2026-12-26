// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Cosmos: Profile",
        summary:
            "Get a public Cosmos profile with bio, links, and follower counts.",
        description:
            "Get a public Cosmos profile with bio, links, and follower counts. Public data only. One credit per successful request, including successful empty results.",
        docsUrl: "https://docs.scrapecreators.com/v1/cosmos/profile",
        categories: ["cosmos"],
    },
    request: { method: "GET", path: "/v1/cosmos/profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
