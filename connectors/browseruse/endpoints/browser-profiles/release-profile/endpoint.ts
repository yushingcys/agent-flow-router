import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zProfileId } from "../../../schema/common.ts";

/** `DELETE /profiles/{id}` - the browseruse/browser-profile RELEASES
 *  anchor. */
export default defineEndpoint({
    meta: {
        displayName: "Delete Browser Profile",
        summary: "Delete a browser profile you own and its saved logins.",
        description: "Permanently delete one of your browser profiles with " +
            "every cookie and login in it.",
        docsUrl: "https://docs.browser-use.com/cloud/browser/sticky-identity",
        categories: ["browser-automation"],
        notes: ["Irreversible: the saved logins cannot be recovered."],
    },
    endpoint: "/browser-profiles/release",
    request: { method: "DELETE", path: "/api/v4/profiles/{profileId}" },
    input: {
        schema: {
            pathParams: z.object({ profileId: zProfileId }).strict(),
        },
    },
    resources: {
        releases: [{
            id: "browseruse/browser-profile",
            key: "$.pathParams.profileId",
        }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
