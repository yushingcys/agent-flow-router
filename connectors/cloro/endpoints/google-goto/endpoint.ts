import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "cloro Resolve Google Link",
        summary: "Resolve a Google redirect link to the page it points to.",
        description:
            "Turn a google.com/goto or google.com/url redirect link, " +
            "such as the redirectLink beside a result from " +
            "cloro#monitor/google, cloro#monitor/google/news or " +
            "cloro#monitor/aimode, into its destination URL.",
        docsUrl:
            "https://cloro.com/docs/api-reference/endpoint/google/resolve-goto",
        categories: ["seo"],
        notes: ["Billing: 0.1 credits per link resolved; a failure is free."],
    },
    request: { method: "POST", path: "/monitor/google/goto" },
    input: {
        schema: {
            body: z.strictObject({
                url: z.string().regex(
                    /^https?:\/\/(www\.)?google\.com\/(goto|url)\?/,
                    "must be a google.com /goto or /url link",
                ).describe("The Google redirect link, as an absolute URL."),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.1 },
        },
    },
});
