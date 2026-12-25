// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Snapchat Spotlight",
        summary:
            "Fetch a public Snapchat Spotlight video by URL: title, description, views, shares, comments, likes, upload date, duration, creator, thumbnail and video URL.",
        description:
            "Fetch a public Snapchat Spotlight video by URL: title, description, views, shares, comments, likes, upload date, duration, creator, thumbnail and video URL.",
        docsUrl: "https://getanyapi.com/api/snapchat/spotlight",
        categories: ["snapchat"],
    },
    endpoint: "/snapchat.spotlight",
    request: { method: "POST", path: "/v1/run/snapchat.spotlight" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0006 },
            label: "request",
        },
    },
});
