// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Telegram: Channel Details",
        summary:
            "Retrieves public Telegram channel or group metadata including its name, description, avatar, verification status, subscriber or member count, and public media counters.",
        description:
            "Retrieves public Telegram channel or group metadata including its name, description, avatar, verification status, subscriber or member count, and public media counters. This endpoint uses Telegram's public web preview and does not use a logged-in Telegram account. Private channels, invite-only groups, numeric IDs, and channels with no public web preview are not supported.",
        docsUrl: "https://docs.scrapecreators.com/v1/telegram/channel",
        categories: ["telegram"],
    },
    request: { method: "GET", path: "/v1/telegram/channel" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
