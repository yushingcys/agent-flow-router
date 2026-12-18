// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Page Events",
        summary:
            "List upcoming and past events hosted by any public Facebook page by URL (name, schedule, venue, and host) as normalized JSON.",
        description:
            "List upcoming and past events hosted by any public Facebook page by URL (name, schedule, venue, and host) as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/facebook/profile-events",
        categories: ["facebook"],
    },
    endpoint: "/facebook.profile_events",
    request: { method: "POST", path: "/v1/run/facebook.profile_events" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
