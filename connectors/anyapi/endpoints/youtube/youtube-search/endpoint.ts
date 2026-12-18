// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Search",
        summary:
            "Search YouTube and get matching videos (title, channel, views, length, publish time) as normalized JSON.",
        description:
            "Search YouTube and get matching videos (title, channel, views, length, publish time) as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/youtube/search",
        categories: ["youtube"],
    },
    endpoint: "/youtube.search",
    request: { method: "POST", path: "/v1/run/youtube.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0005 },
            label: "request",
        },
    },
});
