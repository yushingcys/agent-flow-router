import { defineEndpoint } from "@shared/core";
import { zResourcePath } from "../../../schema/common.ts";

/** `DELETE /v1/projects/-/platforms/resources/{resourceId}` */
export default defineEndpoint({
    meta: {
        displayName: "Disconnect Telegram Bot",
        summary: "Disconnect your workspace's Telegram bot.",
        description:
            "Give a resource back. For a Telegram bot, your agent stops " +
            "receiving and sending through it. The answer is an operation " +
            "to follow with /operations/get.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/resources/release-resource",
        categories: ["agentic-messaging"],
    },
    endpoint: "/platform-resources/release",
    request: {
        method: "DELETE",
        path: "/v1/projects/-/platforms/resources/{resourceId}",
    },
    input: { schema: { pathParams: zResourcePath } },
    resources: { reads: [{ id: "photon/project" }] },
});
