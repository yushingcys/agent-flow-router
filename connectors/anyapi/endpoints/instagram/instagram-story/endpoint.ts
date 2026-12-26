// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Story",
        summary:
            "Fetch one live Instagram story by its link or id, with its image or video, posting time, author, and the accounts, links and stickers placed on it.",
        description:
            "Fetch one live Instagram story by its link or id, with its image or video, posting time, author, and the accounts, links and stickers placed on it.",
        docsUrl: "https://getanyapi.com/api/instagram/story",
        categories: ["instagram"],
    },
    endpoint: "/instagram.story",
    request: { method: "POST", path: "/v1/run/instagram.story" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0022 },
            label: "request",
        },
    },
});
