// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Zhihu Profile",
        summary:
            "Fetch a public Zhihu profile with normalized identity and audience data.",
        description:
            "Fetch a public Zhihu profile with normalized identity and audience data.",
        docsUrl: "https://getanyapi.com/api/zhihu/profile",
        categories: ["zhihu"],
    },
    endpoint: "/zhihu.profile",
    request: { method: "POST", path: "/v1/run/zhihu.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
