// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Live Status",
        summary:
            "Check whether a public X (Twitter) account is broadcasting live right now, by username, with the live broadcast's id, start time and viewer count when it is.",
        description:
            "Check whether a public X (Twitter) account is broadcasting live right now, by username, with the live broadcast's id, start time and viewer count when it is.",
        docsUrl: "https://getanyapi.com/api/x-twitter/live-status",
        categories: ["twitter"],
    },
    endpoint: "/twitter.live_status",
    request: { method: "POST", path: "/v1/run/twitter.live_status" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0024 },
            label: "request",
        },
    },
});
