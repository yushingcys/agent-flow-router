import { defineEndpoint, UsageModelKind } from "@shared/core";

/** List YOUR sandboxes from the ownership window - never E2B's own list,
 *  which holds every tenant of the shared project. */
export default defineEndpoint({
    meta: {
        displayName: "List Your Sandboxes",
        summary: "List the sandboxes you own.",
        description: "List the sandboxes this workspace created: each one's " +
            "`sandboxID` (what every other sandbox endpoint takes as `id`), " +
            "template, size and timeout. Use /sandboxes/{id} for whether " +
            "one is running or paused right now.",
        docsUrl: "https://docs.e2b.dev/sandbox/list",
        categories: ["virtual-machines"],
        notes: [
            "A sandbox that reached its timeout can stay listed for up to a " +
            "day; /sandboxes/{id} answers 404 for it.",
        ],
    },
    endpoint: "/list-sandboxes",
    request: { method: "GET", path: "/v2/sandboxes" },
    resources: { reads: [{ id: "e2b/sandbox" }] },
    lifecycle: {
        start: async ({ utils }) => {
            const rows = await utils.resources.owned({
                resource: "e2b/sandbox",
            });
            const sandboxes = rows.map((row) => ({
                sandboxID: row.externalId,
                ...(typeof row.data === "object" && row.data !== null &&
                        !Array.isArray(row.data)
                    ? row.data
                    : {}),
            }));
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: { count: sandboxes.length, sandboxes },
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
