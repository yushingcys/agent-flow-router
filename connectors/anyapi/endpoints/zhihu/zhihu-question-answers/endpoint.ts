// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Zhihu Question Answers",
        summary:
            "List the first page of public answers to a Zhihu question with normalized authors and engagement data.",
        description:
            "List the first page of public answers to a Zhihu question with normalized authors and engagement data. It can return fewer answers than requested, even when the question has more. Pagination is not supported.",
        docsUrl: "https://getanyapi.com/api/zhihu/question-answers",
        categories: ["zhihu"],
    },
    endpoint: "/zhihu.question_answers",
    request: { method: "POST", path: "/v1/run/zhihu.question_answers" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
