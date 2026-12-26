import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBrowserPath } from "../../../schema/common.ts";

/** `PATCH /browsers/{id} {"action": "stop"}` - the browseruse/browser
 *  RELEASES anchor. Stopped in the run, so billing ends now; the resource's
 *  release op then waits for the final proxy figure. */
export default defineEndpoint({
    meta: {
        displayName: "Stop Cloud Browser",
        summary: "Stop a cloud browser you rented and end its billing.",
        description: "Stop one of your browsers. Its tabs are lost; a " +
            "profile it was started from keeps its logins. The time and " +
            "traffic it used are then charged.",
        docsUrl: "https://docs.browser-use.com/cloud/browser/quickstart",
        categories: ["browser-automation"],
        notes: [
            "Read /browser-sessions/downloads and get first if you need its " +
            "files: a released browser is no longer yours to read.",
        ],
    },
    endpoint: "/browser-sessions/release",
    request: { method: "PATCH", path: "/api/v4/browsers/{browserId}" },
    input: { schema: { pathParams: zBrowserPath } },
    resources: {
        releases: [{ id: "browseruse/browser", key: "$.pathParams.browserId" }],
    },
    lifecycle: {
        start: async ({ utils }) => {
            const res = await utils.request({ body: { action: "stop" } });
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
