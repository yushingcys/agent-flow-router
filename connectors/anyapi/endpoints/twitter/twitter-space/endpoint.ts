// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Space",
        summary:
            "Get one X (Twitter) Space by URL or id: its title, state, host, start, end and scheduled times, live listener and replay counts, whether a replay is available, and the admins and speakers on stage.",
        description:
            "Get one X (Twitter) Space by URL or id: its title, state, host, start, end and scheduled times, live listener and replay counts, whether a replay is available, and the admins and speakers on stage.",
        docsUrl: "https://getanyapi.com/api/x-twitter/space",
        categories: ["twitter"],
    },
    endpoint: "/twitter.space",
    request: { method: "POST", path: "/v1/run/twitter.space" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0003 },
            label: "request",
        },
    },
});
