import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";

/**
 * /browser-profiles/provision - allocate a browser profile, the
 * firecrawl/browser-profile CREATES anchor. The run makes NO upstream call:
 * Firecrawl has no create route, a profile comes to exist when a session
 * opened with a new name saves to it. What has to be created is a name no
 * other workspace holds, so it is minted from the run id, never chosen.
 */
export default defineEndpoint({
    meta: {
        displayName: "Create Browser Profile",
        summary: "Create a private profile that keeps cookies and logins.",
        description: "Create a private browser profile for this workspace. " +
            "Flow: (1) create it here, (2) open a browser with " +
            "/interact/create and `profile: {name}`, log in, (3) close it " +
            "with /interact/release, which saves its cookies, storage and " +
            "logins, (4) open later sessions with the same profile to start " +
            "signed in. Free to create and keep.",
        docsUrl:
            "https://docs.firecrawl.dev/features/browser#persistent-sessions",
        categories: ["browser-automation"],
        notes: [
            "The returned `name` identifies the profile everywhere; " +
            "`label` is only for you.",
        ],
    },
    endpoint: "/browser-profiles/provision",
    /** The route that brings the profile into being upstream; never called
     *  by this run. */
    request: { method: "POST", path: "/interact" },
    input: {
        schema: {
            body: z.object({
                label: z.string().min(1).max(128).describe(
                    "A label to recognise the profile by, e.g. Work CRM.",
                ).optional(),
            }).strict(),
        },
    },
    timeouts: { requestMs: 30_000, runMs: 60_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        provisions: [{
            id: "firecrawl/browser-profile",
            seed: ({ data, utils }) => {
                const name = utils.json.str(data.output, "$.name");
                const label = utils.json.optionalStr(data.output, "$.label");
                return {
                    resource: "firecrawl/browser-profile",
                    externalId: name,
                    identifier: label ?? name,
                    data: { ...(label !== undefined ? { label } : {}) },
                };
            },
        }],
    },
    lifecycle: {
        // deno-lint-ignore require-await
        start: async ({ data, utils }) => {
            const label = utils.json.optionalStr(
                data.input.body ?? {},
                "$.label",
            );
            return {
                kind: "COMPLETED",
                httpStatus: 201,
                output: {
                    success: true,
                    name: "af-profile-" + data.run.runId,
                    ...(label !== undefined ? { label } : {}),
                },
            };
        },
    },
});
