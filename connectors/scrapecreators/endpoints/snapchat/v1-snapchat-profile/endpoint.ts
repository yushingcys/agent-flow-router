// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Snapchat: User Profile",
        summary:
            "Retrieves a Snapchat user's public profile, available story snaps, curated highlights, and Spotlight content by handle.",
        description:
            "Retrieves a Snapchat user's public profile, available story snaps, curated highlights, and Spotlight content by handle. Existing field names and types are retained where the public page supplies the data. Metadata no longer exposed by Snapchat is returned as null, including unavailable snapcode, category, subscription-link, and detailed story or Spotlight metadata. A listed story or Spotlight can have snapList: null when Snapchat supplies its title and thumbnail but no playback data. A null collection means its data was unavailable; an empty array means the page explicitly listed no items. The sample shortens the highlight snap list for readability.",
        docsUrl: "https://docs.scrapecreators.com/v1/snapchat/profile",
        categories: ["snapchat"],
    },
    request: { method: "GET", path: "/v1/snapchat/profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
