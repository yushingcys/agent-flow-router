// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Profile About",
        summary:
            "Get the About this account page of an X (Twitter) account: the country or region it is based in, where it was created, how many times it changed its username and when, and since when it has been ve...",
        description:
            "Get the About this account page of an X (Twitter) account: the country or region it is based in, where it was created, how many times it changed its username and when, and since when it has been verified.",
        docsUrl: "https://getanyapi.com/api/x-twitter/profile-about",
        categories: ["twitter"],
    },
    endpoint: "/twitter.profile_about",
    request: { method: "POST", path: "/v1/run/twitter.profile_about" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0003 },
            label: "request",
        },
    },
});
