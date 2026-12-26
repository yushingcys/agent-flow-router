// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Pinterest: Profile",
        summary:
            "Looks up a public Pinterest profile by URL, including regional pinterest.com links such as ph.pinterest.com.",
        description:
            "Looks up a public Pinterest profile by URL, including regional pinterest.com links such as ph.pinterest.com. Returns its ID, username, canonical profile URL, display name, bio, profile image, website, and public counts. Counts are for the profile, not an individual board. Missing counts are null; a reported count of zero stays zero. This endpoint does not list Pins or boards. Invalid URLs, confirmed private or missing profiles, and upstream failures are not charged.",
        docsUrl: "https://docs.scrapecreators.com/v1/pinterest/profile",
        categories: ["pinterest"],
    },
    request: { method: "GET", path: "/v1/pinterest/profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
