import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBrowserPath } from "../../../schema/common.ts";

/** `GET /browsers/{id}/downloads`. */
export default defineEndpoint({
    meta: {
        displayName: "List Browser Downloads",
        summary:
            "List the files a cloud browser you rented has downloaded, with links on request.",
        description: "List the files your browser downloaded: name, size and " +
            "time, and a download link for each when you ask for it.",
        docsUrl:
            "https://docs.browser-use.com/cloud/api-v4/browsers/list-browser-session-downloads",
        categories: ["browser-automation"],
        notes: ["Download links expire after 15 minutes."],
    },
    endpoint: "/browser-sessions/downloads",
    request: { method: "GET", path: "/api/v4/browsers/{browserId}/downloads" },
    input: {
        schema: {
            pathParams: zBrowserPath,
            queryParams: z.object({
                limit: z.number().int().min(1).max(100).describe(
                    "Files per page. Default 50.",
                ).optional(),
                cursor: z.string().min(1).describe(
                    "`nextCursor` of the page before.",
                ).optional(),
                includeUrls: z.boolean().describe(
                    "Add a download link to each file. Default false.",
                ).optional(),
            }).strict(),
        },
    },
    resources: {
        reads: [{ id: "browseruse/browser", key: "$.pathParams.browserId" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
