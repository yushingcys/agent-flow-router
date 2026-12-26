// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Telegram Post",
        summary:
            "Get one public Telegram channel post by its t.me link: text, posting time, views, photo and video links, and reactions.",
        description:
            "Get one public Telegram channel post by its t.me link: text, posting time, views, photo and video links, and reactions.",
        docsUrl: "https://getanyapi.com/api/telegram/post",
        categories: ["telegram"],
    },
    endpoint: "/telegram.post",
    request: { method: "POST", path: "/v1/run/telegram.post" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});
