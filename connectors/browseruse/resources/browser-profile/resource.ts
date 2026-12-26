import { z } from "zod";
import { defineResource, resourceUsage } from "@shared/core";

/** browseruse/browser-profile - saved browser state owned by this
 *  workspace. Free upstream; a $0 line keeps the host's clock. */
export default defineResource({
    slug: "browser-profile",
    meta: {
        displayName: "Browser Profile",
        summary: "Cookies and logins kept between browser sessions.",
        description: "A Browser Use profile owned by this workspace. Free; " +
            "it lives until you delete it.",
        docsUrl: "https://docs.browser-use.com/cloud/browser/sticky-identity",
    },
    data: z.strictObject({ name: z.string().optional() }),
    usage: resourceUsage.free(),
    lifecycle: {
        verify: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/api/v4/profiles/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (res.status === 404) {
                return { active: false, inactiveReason: "http_404" };
            }
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "browseruse profile verify failed with HTTP " + res.status,
                );
            }
            return { active: true };
        },
        release: async ({ data, utils }) => {
            const res = await utils.http({
                method: "DELETE",
                path: "/api/v4/profiles/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (
                !(res.status >= 200 && res.status < 300) && res.status !== 404
            ) {
                throw new Error(
                    "browseruse profile release failed with HTTP " +
                        res.status,
                );
            }
            return { released: true };
        },
    },
});
