// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Embed HTML",
        summary:
            "Returns the raw HTML embed snippet for an Instagram user's profile widget.",
        description:
            "Returns the raw HTML embed snippet for an Instagram user's profile widget. The response contains a single html string that can be inserted into a webpage to render an embeddable Instagram profile card. Requires the user's handle as input.",
        docsUrl: "https://docs.scrapecreators.com/v1/instagram/user/embed",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v1/instagram/user/embed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
