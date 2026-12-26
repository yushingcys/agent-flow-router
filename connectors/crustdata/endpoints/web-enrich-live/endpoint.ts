import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zWebEnrichLiveBody } from "./schema/inputs.ts";

/** POST /web/enrich/live — fetch live webpage title and HTML content for up to 10 URLs. */
export default defineEndpoint({
    meta: {
        displayName: "Fetch Live Web Pages",
        summary:
            "Fetch live page titles and HTML content for up to 10 public URLs in real time.",
        description:
            "Retrieve the live page `title`, `status`, `timestamp`, and full " +
            "`content` (HTML) of 1 to 10 public web URLs via Crustdata's Web " +
            "Fetch API (`2025-11-01`), with optional `human_mode: true` for " +
            "pages protected by bot controls.",
        docsUrl: "https://docs.crustdata.com/docs/api/web-fetch",
        categories: ["web-scraping", "web-extraction"],
        notes: [
            "Accepts 1 to 10 http(s) URLs per call.",
            "Costs 1 credit per successfully fetched URL (`success: true`); failed URLs (`success: false`) cost 0 credits. Settled from `x-credits-used` when present.",
        ],
    },
    endpoint: "/web/enrich/live",
    request: { method: "POST", path: "/web/enrich/live" },
    input: { schema: { body: zWebEnrichLiveBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "credits",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: data.input.body.urls.length,
            },
        }),
        evidence: ({ data, utils }) => {
            const headerCredits = utils.json.optionalGet(
                data.lifecycle?.state ?? null,
                "$.data.actualCredits",
            );
            if (typeof headerCredits === "number") {
                return { counts: { CREDIT: Math.round(headerCredits) } };
            }
            let succeeded = 0;
            if (Array.isArray(data.output)) {
                for (const item of data.output) {
                    if (utils.json.optionalGet(item, "$.success") === true) {
                        succeeded += 1;
                    }
                }
            }
            return { counts: { CREDIT: succeeded } };
        },
    },
});
