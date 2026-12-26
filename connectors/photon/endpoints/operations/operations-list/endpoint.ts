import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zListPaging } from "../../../schema/common.ts";

/** `GET /v1/projects/-/platforms/operations` */
export default defineEndpoint({
    meta: {
        displayName: "List Setup Operations",
        summary:
            "List your workspace's bot connections and releases, oldest first.",
        description:
            "List every connect and release operation of your workspace " +
            "with its state.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/operations/list-operations",
        categories: ["agentic-messaging"],
    },
    endpoint: "/operations/list",
    request: { method: "GET", path: "/v1/projects/-/platforms/operations" },
    input: {
        schema: {
            queryParams: z.object({
                state: z.string().min(1).describe(
                    "Comma-separated states: pending, running, succeeded, failed, " +
                        "cancelled.",
                ).optional(),
                type: z.enum(["resource.provision", "resource.release"])
                    .describe(
                        "Only operations of this type.",
                    ).optional(),
                resourceId: z.string().min(1).describe(
                    "Only operations on this resource (`pho_res_...`).",
                ).optional(),
                endedAfter: z.string().min(1).describe(
                    "Only operations that ended after this RFC 3339 time.",
                ).optional(),
                ...zListPaging,
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
