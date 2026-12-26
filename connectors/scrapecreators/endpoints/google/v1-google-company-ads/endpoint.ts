// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Google Ads: Company Ads",
        summary: "Fetches public company ads by domain or advertiser_id.",
        description:
            "Fetches public company ads by domain or advertiser_id. The default list includes IDs, previews, and firstShown/lastShown when available, at 1 credit per request. firstShown can be null in /v1/google/ad for the same ad, so keep the list date rather than overwriting it with a null detail date. Setting get_ad_details=true uses the individual-ad source, which can also omit firstShown, and costs 25 credits per request. Login-only ads are unavailable.",
        docsUrl: "https://docs.scrapecreators.com/v1/google/company/ads",
        categories: ["ads"],
    },
    request: { method: "GET", path: "/v1/google/company/ads" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    label: "base request",
                    description: "1 credit for a page of ads",
                    consumes: { credit: "default", amount: 1 },
                },
                ad_details: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "get_ad_details surcharge",
                    description:
                        "+24 credits (25 total) when get_ad_details=true",
                    consumes: { credit: "default", amount: 24 },
                },
            },
        },
        estimate: ({ data }) => ({
            counts: data.input.queryParams.get_ad_details === "true"
                ? { ad_details: 1 }
                : {},
        }),
        evidence: ({ data }) => ({
            counts: data.input.queryParams.get_ad_details === "true"
                ? { ad_details: 1 }
                : {},
        }),
    },
});
