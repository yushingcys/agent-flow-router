import { defineProvider, presets } from "@shared/core";

/**
 * Reverse Contact (reversecontact.com) - people and company enrichment,
 * search, saved and live profile reads, and contact finding, against
 * `https://api.reversecontact.com/v2` (OpenAPI 3.1 at
 * docs.reversecontact.com/openapi.json, read 2026-12-25), auth
 * `Authorization: Bearer rc_...`.
 *
 * The `/v2/search/organizations*` paths are marked deprecated in the spec;
 * the docs here call their replacements, `/v2/search/companies*`.
 *
 * SYNC vs ASYNC: enrich, search and saved-profile reads answer inline. The
 * live reads and the contact finders answer with a `webhookId` and are
 * polled at `GET /v2/webhooks/{webhookId}`: those five endpoints share
 * `lifecycle.ts`.
 *
 * BILLING: one pool of Reverse Contact credits, on the monthly rate card
 * (docs.reversecontact.com/pricing, 2026-12-07; each operation's
 * `x-credits` in the spec). Every response reports its own draw: a sync
 * call at `quotas.creditsConsumed`, a finished task at
 * `data.creditsConsumed` (net of refunds, the poll's own `quotas` reads 0).
 * `consolidate` claims it and drops the whole `quotas` block, which is OUR
 * workspace's balance and limits. Within the plan's daily cached allowance
 * the vendor reports 0: that empty claim falls back to the list rate.
 *
 * Counts and status checks are free on a paid plan and 1 credit on the Free
 * plan. They are modelled as FREE, so `consolidate` claims nothing there.
 */
export default defineProvider({
    name: "reversecontact",
    meta: {
        displayName: "Reverse Contact",
        summary:
            "Find and enrich people and companies: reverse email lookup, LinkedIn profiles, emails and phone numbers.",
        description: "Reverse Contact - B2B people and company data. Turn " +
            "an email or a name and company into a full professional " +
            "profile, a domain into a company profile, search people and " +
            "companies by filters or in plain language, read a LinkedIn " +
            "profile from saved data or live, and find or verify work " +
            "emails, personal emails and phone numbers.",
        homepageUrl: "https://www.reversecontact.com",
        docsUrl: "https://docs.reversecontact.com",
        categories: ["people-enrichment", "company-enrichment"],
        notes: [
            "A lookup that finds nothing answers 404 and is not billed, " +
            "except where the endpoint says otherwise.",
            "A 451 means the person or company asked not to be processed " +
            "(GDPR / CCPA): do not retry.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: { baseUrl: "https://api.reversecontact.com" },
    // The task poll holds the request for up to 20s (`wait=20`), and the
    // vendor asks for at least 2s between polls. Tasks usually finish in
    // under 15s but can take tens of minutes; the async endpoints set their
    // own longer runMs.
    timeouts: { requestMs: 60_000, runMs: 60_000, pollMs: 2_000 },
    usage: {
        credits: { default: { label: "Reverse Contact credits" } },
        consolidate: ({ data, utils }) => {
            const task = utils.json.pluck(
                data.output,
                "$.data.creditsConsumed",
            );
            const quotas = utils.json.pluck(task.rest, "$.quotas");
            const spent = task.value ??
                utils.json.optionalNum(data.output, "$.quotas.creditsConsumed");
            return {
                credits: {
                    ...(data.usage.model.kind !== "FREE" &&
                            typeof spent === "number"
                        ? { default: spent }
                        : {}),
                },
                output: quotas.rest,
            };
        },
    },
    output: {
        /** Errors: `{success: false, error: {code, message, details}}`; a
         *  failed task is a 200 envelope with `data.errorCode`. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const code = utils.json.optionalGet(data.output, "$.error.code") ??
                utils.json.optionalGet(data.output, "$.data.errorCode");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : typeof code === "string"
                    ? "Reverse Contact task failed: " + code
                    : "Reverse Contact API error",
                ...(typeof code === "string" ? { error_code: code } : {}),
                raw: utils.json.pluck(data.output, "$.quotas").rest,
            };
        },
    },
});
