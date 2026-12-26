// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Google Ads: Advertiser Search",
        summary:
            "Searches the Google Ad Transparency Library for advertisers by name.",
        description:
            "Searches the Google Ad Transparency Library for advertisers by name. Returns a list of matching advertisers with their name, advertiser_id, and region, plus a list of associated website domains. Use the returned advertiser_id to look up a company's ads. Defaults to US when region is not passed, so pass a 2-letter country code like AU or CA when searching for advertisers in another region.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/google/adLibrary/advertisers/search",
        categories: ["ads"],
    },
    endpoint: "/v1/google/ad-library/advertisers/search",
    request: { method: "GET", path: "/v1/google/adLibrary/advertisers/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
