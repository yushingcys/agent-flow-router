// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Zhihu Question",
        summary:
            "Fetch a public Zhihu question with normalized text and engagement statistics.",
        description:
            "Fetch a public Zhihu question with normalized text and engagement statistics.",
        docsUrl: "https://getanyapi.com/api/zhihu/question",
        categories: ["zhihu"],
    },
    endpoint: "/zhihu.question",
    request: { method: "POST", path: "/v1/run/zhihu.question" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
