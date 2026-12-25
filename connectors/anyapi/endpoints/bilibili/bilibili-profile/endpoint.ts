// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bilibili Profile",
        summary:
            "Fetch a public Bilibili creator profile by user id with follower, following, video and like counts.",
        description:
            "Fetch a public Bilibili creator profile by user id with follower, following, video and like counts.",
        docsUrl: "https://getanyapi.com/api/bilibili/profile",
        categories: ["bilibili"],
    },
    endpoint: "/bilibili.profile",
    request: { method: "POST", path: "/v1/run/bilibili.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
