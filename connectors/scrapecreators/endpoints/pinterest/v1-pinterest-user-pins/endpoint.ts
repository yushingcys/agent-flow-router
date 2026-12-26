// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Pinterest: User Pins",
        summary: "Lists public Pins from a Pinterest profile.",
        description:
            "profile (default): Public Pins from the profile, which can include both created and saved Pins. created: Only Pins from the profile's Created tab. There is no Saved-only option. Pins include repin_count and reaction_counts; either field is null when its value is unavailable. Pass the returned cursor with the same handle and feed to continue; a null cursor means there are no more pages. Each successful page costs one credit, including an empty page.",
        docsUrl: "https://docs.scrapecreators.com/v1/pinterest/user/pins",
        categories: ["pinterest"],
    },
    request: { method: "GET", path: "/v1/pinterest/user/pins" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
