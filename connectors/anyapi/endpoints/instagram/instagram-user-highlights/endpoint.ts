// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram User Highlights",
        summary: "List an Instagram account's story highlight reels by handle.",
        description:
            "List an Instagram account's story highlight reels by handle.",
        docsUrl: "https://getanyapi.com/api/instagram/user-highlights",
        categories: ["instagram"],
    },
    endpoint: "/instagram.user_highlights",
    request: { method: "POST", path: "/v1/run/instagram.user_highlights" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
