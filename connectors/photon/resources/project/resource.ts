import { z } from "zod";
import { defineResource, resourceUsage } from "@shared/core";

/**
 * photon/project - the workspace's own Photon project: the boundary that
 * keeps its contacts, conversations and files apart from every other
 * workspace's (see provider.ts). The externalId is Photon's project id.
 * Free upstream; a $0 line keeps the host's clock.
 */
export default defineResource({
    slug: "project",
    meta: {
        displayName: "Messaging Setup",
        summary:
            "This workspace's private iMessage and Telegram contacts, conversations and files.",
        description: "A Photon project owned by this workspace. Free, with " +
            "up to 25 iMessage contacts; it lives until you delete it.",
        docsUrl: "https://photon.codes/docs/beta/plans-and-billing/plans",
    },
    data: z.strictObject({}),
    usage: resourceUsage.free(),
    lifecycle: {
        verify: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/v1/projects/" +
                    encodeURIComponent(data.resource.externalId),
                headers: { "Photon-Version": "2026-07-01" },
            });
            if (res.status === 404) {
                return { active: false, inactiveReason: "http_404" };
            }
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "photon project verify failed with HTTP " + res.status,
                );
            }
            return { active: true };
        },
        /** Deleting a deleted project also succeeds. */
        release: async ({ data, utils }) => {
            const res = await utils.http({
                method: "DELETE",
                path: "/v1/projects/" +
                    encodeURIComponent(data.resource.externalId),
                headers: { "Photon-Version": "2026-07-01" },
            });
            if (
                !(res.status >= 200 && res.status < 300) && res.status !== 404
            ) {
                throw new Error(
                    "photon project release failed with HTTP " + res.status,
                );
            }
            return { released: true };
        },
    },
});
