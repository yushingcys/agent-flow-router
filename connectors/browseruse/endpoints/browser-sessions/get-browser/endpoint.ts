import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBrowserPath } from "../../../schema/common.ts";

/** `GET /browsers/{id}`. */
export default defineEndpoint({
    meta: {
        displayName: "Get Cloud Browser",
        summary:
            "Read a cloud browser you rented: state, addresses, and its recording once stopped.",
        description: "Read one of your browsers: whether it is active or " +
            "stopped, its `cdpUrl` and `liveUrl`, when it stops, the proxy " +
            "traffic it used, and a download link for the recording when " +
            "one was made.",
        docsUrl: "https://docs.browser-use.com/cloud/browser/live-preview",
        categories: ["browser-automation"],
        notes: [
            "`recordingUrl` appears some time after the browser stops; " +
            "`recordingAvailable: false` means it never will.",
        ],
    },
    endpoint: "/browser-sessions/get",
    request: { method: "GET", path: "/api/v4/browsers/{browserId}" },
    input: { schema: { pathParams: zBrowserPath } },
    resources: {
        reads: [{ id: "browseruse/browser", key: "$.pathParams.browserId" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
