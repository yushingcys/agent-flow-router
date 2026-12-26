import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zInteractBody } from "../../schema/interact.ts";

/**
 * `POST /v2/interact` - the firecrawl/interact-session resource's CREATES
 * anchor. Free itself; the session bills per minute through the resource
 * until it is released or times out.
 *
 * A profile name reaches saved logins across the whole shared account, so
 * the run proceeds only with one this workspace OWNS. The check is in the
 * start fn because a keyed binding cannot be optional.
 */
export default defineEndpoint({
    meta: {
        displayName: "Create Interact Browser",
        summary:
            "Open a remote browser you drive with code or CDP, billed per minute.",
        description: "Open a remote browser owned by this workspace. Run " +
            "Playwright (Node or Python) or agent-browser commands in it " +
            "with /interact/execute, or connect your own client to " +
            "`cdpUrl`; watch it at `liveViewUrl` or let a person take over " +
            "at `interactiveLiveViewUrl`. Pass a `profile` you own to start " +
            "with its saved cookies and logins. Bills 2 credits per minute " +
            "until you release it with /interact/release or a timeout ends " +
            "it. For one page's content /scrape is cheaper.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/browser-create",
        categories: ["browser-automation"],
        notes: [
            "This call is free, but the session SPENDS CREDITS while it " +
            "exists, idle or not: 2 per minute, one minute minimum. " +
            "Release it as soon as you are done.",
            "Defaults: ends after 10 minutes, or 5 idle minutes.",
            "cdpUrl and the live view URLs control the browser: whoever " +
            "holds them drives it. They are only returned here.",
            "Changes reach a profile only when the session is released, " +
            "and only one saving session per profile may run (409).",
        ],
    },
    endpoint: "/interact/create",
    request: { method: "POST", path: "/interact" },
    input: {
        schema: {
            // Both timeouts are always sent: Firecrawl's docs disagree on
            // the ttl default (300 or 600 s), and the meter needs the ones
            // the session really has.
            body: zInteractBody.extend({
                ttl: zInteractBody.shape.ttl.unwrap().default(600),
                activityTtl: zInteractBody.shape.activityTtl.unwrap()
                    .default(300),
            }),
        },
    },
    timeouts: { requestMs: 60_000, runMs: 70_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        provisions: [{
            id: "firecrawl/interact-session",
            seed: ({ data, utils }) => {
                const $ = utils.json;
                const id = $.optionalStr(data.output, "$.id");
                if (id === undefined) {
                    throw new Error(
                        "firecrawl returned success but no session id",
                    );
                }
                const body = data.input.body ?? {};
                const profile = $.optionalStr(body, "$.profile.name");
                return {
                    resource: "firecrawl/interact-session",
                    externalId: id,
                    data: {
                        ttl: $.num(body, "$.ttl"),
                        activityTtl: $.num(body, "$.activityTtl"),
                        ...(profile !== undefined ? { profile } : {}),
                    },
                };
            },
        }],
        reads: [{ id: "firecrawl/browser-profile" }],
    },
    lifecycle: {
        start: async ({ data, utils }) => {
            const profile = utils.json.optionalStr(
                data.input.body ?? {},
                "$.profile.name",
            );
            if (profile !== undefined) {
                const owned = await utils.resources.owned({
                    resource: "firecrawl/browser-profile",
                    externalId: profile,
                });
                if (owned.length === 0) {
                    return {
                        kind: "COMPLETED",
                        httpStatus: 404,
                        output: {
                            success: false,
                            error: "Browser profile " + profile +
                                " is not owned by this workspace. Create " +
                                "one with /browser-profiles/provision.",
                        },
                    };
                }
            }
            const res = await utils.request();
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
});
