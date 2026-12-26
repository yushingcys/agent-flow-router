// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Videos",
        summary:
            "Search Google for video results (YouTube and others) with title, link, thumbnail, and source.",
        description:
            "Search Google for video results (YouTube and others) with title, link, thumbnail, and source.",
        docsUrl: "https://getanyapi.com/api/google/videos",
        categories: ["video-search"],
    },
    endpoint: "/google.videos",
    request: { method: "POST", path: "/v1/run/google.videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
