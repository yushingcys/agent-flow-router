// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Hashflags",
        summary:
            "List X (Twitter) hashflags: the branded hashtags that show a custom emoji next to them, each with its emoji image and the dates it is active.",
        description:
            "List X (Twitter) hashflags: the branded hashtags that show a custom emoji next to them, each with its emoji image and the dates it is active.",
        docsUrl: "https://getanyapi.com/api/x-twitter/hashflags",
        categories: ["twitter"],
    },
    endpoint: "/twitter.hashflags",
    request: { method: "POST", path: "/v1/run/twitter.hashflags" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0003 },
            label: "request",
        },
    },
});
