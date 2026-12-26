// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Douyin Audience Demographics",
        summary:
            "Follower demographics of a Douyin creator: gender, age, province, city, city tier, phone brand, interests and audience group.",
        description:
            "Follower demographics of a Douyin creator: gender, age, province, city, city tier, phone brand, interests and audience group.",
        docsUrl: "https://getanyapi.com/api/douyin/audience-demographics",
        categories: ["douyin"],
    },
    endpoint: "/douyin.audience_demographics",
    request: { method: "POST", path: "/v1/run/douyin.audience_demographics" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0036 },
            label: "request",
        },
    },
});
