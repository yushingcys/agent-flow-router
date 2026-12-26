import { defineProvider, presets } from "@shared/core";

/**
 * EveryInfra (everyinfra.com) - public data from 176 platforms behind one
 * key. One route per capability, `POST /api/v1/social/{platform}/{action}`,
 * whose JSON body is that capability's parameters; auth
 * `Authorization: Bearer <key>`.
 *
 * The endpoints/ tree is GENERATED from `spec.json` by
 * `deno task everyinfra:scaffold` (`--fetch` refreshes the snapshot from the
 * vendor's public OpenAPI document and price catalog). Edit the generator,
 * never the endpoint files.
 *
 * BILLING. Every capability has a price in credits (1 credit = $1/72,000,
 * which the vendor rounds to $0.00001389) for one charged unit: a page or an
 * object, a block of N rows asked for, or one element of an array param. A
 * response carries the charge in `billing`, so the receipt settles the run.
 * A synchronous call that finds nothing is not charged, and the engine
 * cannot zero a flat PER_CALL line, so flat capabilities are metered as one
 * PAGE (lists) or one RESULT (single objects) that counts 0 when the receipt
 * says `charged: false`.
 */
export default defineProvider({
    name: "everyinfra",
    meta: {
        displayName: "EveryInfra",
        summary: "Public data from 176 social, shopping, video, travel, " +
            "job, finance and search platforms.",
        description: "Public web data through one API: profiles, posts, " +
            "comments, products, reviews, rankings, listings and search " +
            "results from Xiaohongshu, Douyin, Kuaishou, Bilibili, Weibo, " +
            "Zhihu, WeChat, Taobao, JD.com, 1688, TikTok, Instagram, X, " +
            "YouTube, Reddit, LinkedIn, Amazon, Google Maps, app stores, " +
            "job boards, prediction markets, government registers and more.",
        homepageUrl: "https://everyinfra.com",
        docsUrl: "https://everyinfra.com/en",
        notes: [
            "Rows are under `results` (an array for lists, one object " +
            "otherwise). A call that finds nothing returns an empty " +
            "`results`, usually with an `empty_reason`, and is normally " +
            "not charged.",
            "To read the next page, send the same request again with " +
            "`page_token` set to the `next_page_token` of the last " +
            "response. Tokens expire after 24 hours, and every page is " +
            "charged.",
            "A slow source can take up to 85 seconds to answer.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: { baseUrl: "https://api.everyinfra.com/api/v1/social" },
    // The vendor works on a call for up to 85 s and cuts it off at 100 s.
    timeouts: { requestMs: 105_000, runMs: 110_000 },
    usage: {
        credits: {
            default: {
                label: "EveryInfra credits",
                description: "prepaid balance, 72,000 credits per US dollar",
            },
        },
        /** `billing.credits` is what the call cost net of refunds. The
         *  receipt fields are lifted out whole: they show our balance. */
        consolidate: ({ data, utils }) => {
            const credits = utils.json.optionalGet(
                data.output,
                "$.billing.credits",
            );
            let output = data.output;
            for (
                const field of [
                    "billing",
                    "billing_state",
                    "billed_units",
                    "quota",
                    "refund",
                    "refund_state",
                    "refunded_credits",
                    "requested_units",
                ]
            ) {
                output = utils.json.pluck(output, "$." + field).rest;
            }
            return {
                credits: {
                    ...(typeof credits === "number"
                        ? { default: credits }
                        : {}),
                },
                output,
            };
        },
        /** Charged units as the receipt counts them (absent means one), in
         *  the units of the doc's single metered line. A job that was partly
         *  refunded restates them in `billed_units`. */
        evidence: ({ data, utils }) => {
            const model = data.usage.model;
            if (model.kind !== "PER_UNIT") return { counts: {} };
            const billed =
                utils.json.optionalGet(data.output, "$.billed_units") ??
                    utils.json.optionalGet(data.output, "$.billing.units");
            const units =
                utils.json.optionalGet(data.output, "$.billing.charged") ===
                        false
                    ? 0
                    : typeof billed === "number"
                    ? billed
                    : 1;
            return { counts: { [model.unit]: units * model.every } };
        },
    },
    output: {
        /** Errors are `{error: {code, message, request_id, reason?, ...}}`,
         *  on a failed job as well. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const code = utils.json.optionalGet(data.output, "$.error.code");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "EveryInfra API error",
                ...(typeof code === "string" ? { code } : {}),
                raw: data.output,
            };
        },
    },
});
