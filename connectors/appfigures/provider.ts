import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * Appfigures API v2 (`https://api.appfigures.com/v2`) — mobile app store
 * intelligence across Apple App Store, Google Play, Mac, Amazon, and Windows:
 * global product search & metadata, star ratings breakdowns, and App
 * Intelligence download & revenue estimates.
 *
 * Authentication: Personal Access Token via `Authorization: Bearer <APPFIGURES_API_KEY>`.
 *
 * Billing: Appfigures meters requests against plan/add-on API quotas. One
 * pool `default` = API calls, PER_CALL 1 (~$0.01/call). Public competitor
 * catalog search, non-owned ratings, and App Intelligence estimates require
 * the corresponding Appfigures Public Data / App Intelligence add-ons.
 */
export default defineProvider({
    name: "appfigures",
    meta: {
        displayName: "Appfigures",
        summary:
            "Mobile app store intelligence: app search and metadata, star ratings reports, and download/revenue estimates.",
        description:
            "Query Appfigures API v2 for Apple App Store and Google Play " +
            "competitive intelligence: search the global app catalog by name, " +
            "developer, or bundle ID; retrieve full product metadata by " +
            "Appfigures ID; pull historical star ratings breakdowns by " +
            "country or date; and fetch App Intelligence download and revenue " +
            "estimates for mobile market sizing.",
        homepageUrl: "https://appfigures.com",
        docsUrl: "https://docs.appfigures.com/api",
        categories: ["app-stores"],
        notes: [
            "Authenticates with a Personal Access Token via `Authorization: Bearer`.",
            "Public competitor lookups (apps not owned by the account) require " +
            "Appfigures' Public Data API scope; `/reports/estimates` requires " +
            "App Intelligence. Unlicensed calls return HTTP 403 and settle at $0.",
            "Rate-limit exhaustion returns HTTP 420 (`Chill Out!`) and settles at $0.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: {
        baseUrl: "https://api.appfigures.com/v2",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 30_000, runMs: 30_000 },
    usage: {
        credits: {
            default: {
                label: "Appfigures API requests",
                description:
                    "Appfigures API v2 calls (~$0.01 per request on paid plans).",
            },
        },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "API request",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(data.output, "$.message");
            const additional = utils.json.optionalGet(
                data.output,
                "$.additional",
            );
            const parts = [message, additional].filter((v) =>
                typeof v === "string" && v !== ""
            );
            return {
                message: parts.length > 0
                    ? parts.join(": ")
                    : "Appfigures API error",
                raw: data.output,
            };
        },
    },
});
