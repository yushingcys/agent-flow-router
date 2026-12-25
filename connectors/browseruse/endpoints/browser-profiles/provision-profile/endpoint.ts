import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";

/** `POST /profiles` - the browseruse/browser-profile CREATES anchor.
 *  `userId` is the project's own label for a profile, not the caller's. */
export default defineEndpoint({
    meta: {
        displayName: "Create Browser Profile",
        summary: "Create a profile that keeps cookies and logins between runs.",
        description: "Create an empty browser profile. Use its id in " +
            "/browser-sessions/provision or /agent/run: what the browser " +
            "logs in to stays in the profile, so the next browser started " +
            "from it is already logged in.",
        docsUrl: "https://docs.browser-use.com/cloud/browser/sticky-identity",
        categories: ["browser-automation"],
        notes: ["Use one profile per identity you want to stay logged in as."],
    },
    endpoint: "/browser-profiles/provision",
    request: { method: "POST", path: "/api/v4/profiles" },
    input: {
        schema: {
            body: z.object({
                name: z.string().min(1).max(100).describe(
                    "A name to recognize the profile by.",
                ).optional(),
            }).strict(),
        },
    },
    resources: {
        provisions: [{
            id: "browseruse/browser-profile",
            seed: ({ data, utils }) => {
                const id = utils.json.str(data.output, "$.id");
                const name = utils.json.optionalGet(data.output, "$.name");
                const named = typeof name === "string" && name !== "";
                return {
                    resource: "browseruse/browser-profile",
                    externalId: id,
                    ...(named ? { identifier: name } : {}),
                    data: { ...(named ? { name } : {}) },
                };
            },
        }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
