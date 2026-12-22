import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zFundSlugQueryParams } from "../../schema/fund-slug.ts";

/** GET /v1/funds/signals - thesis and founder guidance for one fund.
 *  BILLING: 10 credits; a fund without signals answers 404 and is free. */
export default defineEndpoint({
    meta: {
        displayName: "Get Fund Investment Signals",
        summary:
            "Get a venture fund's thesis, signals and founder dos and don'ts.",
        description: "Read what a fund is looking for before you write to " +
            "it: the General Partners' thesis, bullish and contrarian " +
            "signals, founder dos and don'ts, deployment status and source " +
            "URLs.",
        docsUrl: "https://fundmomentum.vc/openapi.json",
        categories: ["funding-data"],
    },
    endpoint: "/funds/signals",
    request: { method: "GET", path: "/v1/funds/signals" },
    input: { schema: { queryParams: zFundSlugQueryParams } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 10 },
        },
    },
});
