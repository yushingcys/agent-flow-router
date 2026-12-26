// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Stories (basic)",
        summary:
            "Fetch a public Instagram account's currently live stories - media URL, owner, and posting time - by username.",
        description:
            "Fetch a public Instagram account's currently live stories - media URL, owner, and posting time - by username. Lightweight projection; for media type, dimensions, and the 24h expiry time use instagram.stories_full.",
        docsUrl: "https://getanyapi.com/api/instagram/stories-thin",
        categories: ["instagram"],
    },
    endpoint: "/instagram.stories_thin",
    request: { method: "POST", path: "/v1/run/instagram.stories_thin" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00183 },
            label: "request",
        },
    },
});
