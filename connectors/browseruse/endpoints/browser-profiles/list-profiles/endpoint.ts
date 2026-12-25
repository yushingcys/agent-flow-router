import { defineEndpoint, UsageModelKind } from "@shared/core";

/** Served from the ownership window, never the project's profile list. */
export default defineEndpoint({
    meta: {
        displayName: "List Your Browser Profiles",
        summary: "List the browser profiles you own.",
        description: "List the browser profiles this workspace created: each " +
            "one's `profileId` and name.",
        docsUrl: "https://docs.browser-use.com/cloud/browser/sticky-identity",
        categories: ["browser-automation"],
    },
    endpoint: "/browser-profiles/list",
    request: { method: "GET", path: "/api/v4/profiles" },
    resources: { reads: [{ id: "browseruse/browser-profile" }] },
    lifecycle: {
        start: async ({ utils }) => {
            const rows = await utils.resources.owned({
                resource: "browseruse/browser-profile",
            });
            const profiles = rows.map((row) => ({
                profileId: row.externalId,
                name: utils.json.optionalStr(row.data, "$.name") ?? null,
            }));
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: { count: profiles.length, profiles },
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
