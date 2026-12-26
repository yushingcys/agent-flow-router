// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Telegram Group",
        summary:
            "Get a public Telegram group by username: title, description, member count, members online, photo and when it was created.",
        description:
            "Get a public Telegram group by username: title, description, member count, members online, photo and when it was created.",
        docsUrl: "https://getanyapi.com/api/telegram/group",
        categories: ["telegram"],
    },
    endpoint: "/telegram.group",
    request: { method: "POST", path: "/v1/run/telegram.group" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
