import { defineEndpoint, UsageModelKind } from "@shared/core";

/** Served from the ownership window, never the project's browser list. */
export default defineEndpoint({
    meta: {
        displayName: "List Your Cloud Browsers",
        summary: "List the cloud browsers you rented.",
        description: "List the browsers this workspace rented and has not " +
            "released: each one's `browserId` and when it stops by itself. " +
            "Use /browser-sessions/get for its live state and addresses.",
        docsUrl: "https://docs.browser-use.com/cloud/browser/quickstart",
        categories: ["browser-automation"],
    },
    endpoint: "/browser-sessions/list",
    request: { method: "GET", path: "/api/v4/browsers" },
    resources: { reads: [{ id: "browseruse/browser" }] },
    lifecycle: {
        start: async ({ utils }) => {
            const rows = await utils.resources.owned({
                resource: "browseruse/browser",
            });
            const browsers = rows.map((row) => ({
                browserId: row.externalId,
                timeoutAt: utils.json.optionalStr(row.data, "$.timeoutAt") ??
                    null,
            }));
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: { count: browsers.length, browsers },
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
