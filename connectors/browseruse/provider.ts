import { defineProvider, presets } from "@shared/core";

/**
 * Browser Use Cloud (browser-use.com) - AI browser agents and raw stealth
 * browsers. REST v4 against the US host `https://api.browser-use.com/api/v4`
 * with `X-Browser-Use-API-Key` (OpenAPI docs.browser-use.com/cloud/openapi/
 * v4.json, version 4.0.0, read 2026-12-25).
 *
 * POOLED TENANCY: one project serves every workspace, so the project-wide
 * lists (`GET /runs`, `/sessions`, `/browsers`, `/profiles`) are never
 * relayed. Browsers, agent sessions and profiles are OWNED RESOURCES and
 * every id a caller sends is checked against the ownership window. Inputs
 * that name other project-wide objects are not accepted: workspaces, files,
 * extensions, network policies, 1Password vaults, Stripe Link connections.
 *
 * RATE CARD (docs.browser-use.com/cloud/guides/billing, read 2026-12-25):
 * $0.06 per browser-hour by the minute, $5 per GB of residential proxy
 * traffic ($0.20 without a proxy), agent runs at model token cost. Every
 * figure used here is the vendor's own, read back in dollars.
 */
export default defineProvider({
    name: "browseruse",
    meta: {
        displayName: "Browser Use",
        summary:
            "AI agents that do tasks in a real browser, and stealth cloud browsers you drive yourself.",
        description: "Give a browser agent a task in plain words and it " +
            "opens sites, clicks, types and reads until it is done, then " +
            "answers in text or in your own JSON shape; keep talking to it " +
            "in the same session. Or rent a stealth cloud Chromium and " +
            "drive it over CDP with Playwright or Puppeteer. Both come with " +
            "captcha solving, residential proxies in 240+ countries and " +
            "profiles that keep logins between runs.",
        homepageUrl: "https://browser-use.com",
        docsUrl: "https://docs.browser-use.com",
        categories: ["browser-automation"],
        notes: [
            "Browsers, agent sessions and profiles are OWNED RESOURCES: " +
            "endpoints only operate on ones this workspace created - a " +
            "foreign or unknown id is a uniform 404.",
        ],
    },
    auth: { inject: presets.auth.header("X-Browser-Use-API-Key") },
    request: { baseUrl: "https://api.browser-use.com" },
    usage: { credits: { default: { label: "US dollars" } } },
    output: {
        /** The project's own cost and plumbing fields. */
        fromResponse: ({ data, utils }) =>
            utils.json.omit(data.output, [
                "browserCost",
                "proxyCost",
                "totalCostUsd",
                "workspaceId",
                "agentSessionId",
            ]),
        /** `{detail}`: text, a list of `{loc, msg}`, or `{code, message}`.
         *  A 402 is about OUR balance, so its text is not relayed. */
        fromError: ({ data, utils }) => {
            const $ = utils.json;
            const reason = $.optionalGet(data.output, "$.reason");
            const detail = $.optionalGet(data.output, "$.detail");
            const cap = $.optionalGet(data.output, "$.detail.code");
            const ours = reason === "insufficient_credits" ||
                reason === "api_key_monthly_spend_limit_reached" ||
                cap === "api_key_monthly_spend_limit_reached";
            const first = $.optionalGet(data.output, "$.detail[0].msg") ??
                $.optionalGet(data.output, "$.message");
            return {
                message: ours
                    ? "Browser Use is not available right now, try again later"
                    : typeof detail === "string" && detail !== ""
                    ? detail
                    : typeof first === "string" && first !== ""
                    ? first
                    : "Browser Use API error",
                ...(ours ? {} : { raw: data.output }),
            };
        },
    },
});
