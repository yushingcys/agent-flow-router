// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Twitch: User Schedule",
        summary:
            "Fetches a user's schedule by handle, returning a list of scheduled events with start time, end time, title, description, and thumbnail URL.",
        description:
            "Fetches a user's schedule by handle, returning a list of scheduled events with start time, end time, title, description, and thumbnail URL. Supports pagination via cursor and a trim option for lighter responses.",
        docsUrl: "https://docs.scrapecreators.com/v1/twitch/user/schedule",
        categories: ["twitch"],
    },
    request: { method: "GET", path: "/v1/twitch/user/schedule" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
