// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Subreddit Details",
        summary:
            "Fetch a subreddit's metadata (weekly active users, description, and category).",
        description:
            "Fetch a subreddit's metadata (weekly active users, description, and category).",
        docsUrl: "https://getanyapi.com/api/reddit/subreddit-details",
        categories: ["reddit"],
    },
    endpoint: "/reddit.subreddit_details",
    request: { method: "POST", path: "/v1/run/reddit.subreddit_details" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0003 },
            label: "request",
        },
    },
});
