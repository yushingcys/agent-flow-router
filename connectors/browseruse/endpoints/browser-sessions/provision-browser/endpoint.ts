import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zProfileId, zProxyCountry } from "../../../schema/common.ts";

/** `POST /browsers` - the browseruse/browser CREATES anchor. A lifecycle
 *  only because the optional profile must be one this workspace owns. */
export const zBrowserBody = z.object({
    timeout: z.number().int().min(1).max(240).describe(
        "Minutes until the browser is stopped for you. It is billed until " +
            "then or until you release it, even with no client connected.",
    ).optional(),
    profileId: zProfileId.optional(),
    proxyCountryCode: zProxyCountry.optional(),
    browserScreenWidth: z.number().int().min(320).max(6144).describe(
        "Browser width in pixels.",
    ).optional(),
    browserScreenHeight: z.number().int().min(320).max(3456).describe(
        "Browser height in pixels.",
    ).optional(),
    allowResizing: z.boolean().describe(
        "Allow resizing during the session; makes the browser easier to " +
            "detect. Default false.",
    ).optional(),
    pdfRendererEnabled: z.boolean().describe(
        "Show PDFs in a tab. false only downloads them. Default true.",
    ).optional(),
    solveCaptchas: z.boolean().describe(
        "Solve captchas automatically. Default true.",
    ).optional(),
    enableRecording: z.boolean().describe(
        "Record the session; /browser-sessions/get has the video after it " +
            "stops. Default false.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Rent Cloud Browser",
        summary:
            "Start a stealth cloud Chromium and get the CDP address to drive it.",
        description: "Start a stealth Chromium in the cloud and get its " +
            "`cdpUrl` for Playwright or Puppeteer and a `liveUrl` to watch " +
            "it. Captchas are solved and traffic goes out through a " +
            "residential proxy in the country you pick. Start it from a " +
            "profile to be logged in already.",
        docsUrl: "https://docs.browser-use.com/cloud/browser/quickstart",
        categories: ["browser-automation"],
        notes: [
            "This call is free, but the browser SPENDS MONEY until it stops: " +
            "$0.06 an hour by the minute, plus proxy traffic at $5 per GB.",
            "Closing the CDP connection does NOT stop it: call " +
            "/browser-sessions/release when done.",
            "`cdpUrl` and `liveUrl` are live credentials; do not share them.",
        ],
    },
    endpoint: "/browser-sessions/provision",
    request: { method: "POST", path: "/api/v4/browsers" },
    input: {
        schema: {
            body: zBrowserBody.extend({
                timeout: zBrowserBody.shape.timeout.unwrap().default(60),
            }),
        },
    },
    resources: {
        provisions: [{
            id: "browseruse/browser",
            /** A 2xx without an id is never "nothing provisioned" for a
             *  metered browser - the throw is the host's alarm. */
            seed: ({ data, utils }) => {
                const id = utils.json.optionalStr(data.output, "$.id");
                if (id === undefined) {
                    throw new Error(
                        "Browser Use returned success but no browser id",
                    );
                }
                return {
                    resource: "browseruse/browser",
                    externalId: id,
                    data: {
                        timeoutAt: utils.json.str(data.output, "$.timeoutAt"),
                        proxied: utils.json.optionalGet(
                            data.input.body ?? {},
                            "$.proxyCountryCode",
                        ) !== null,
                    },
                };
            },
        }],
        reads: [{ id: "browseruse/browser-profile" }],
    },
    lifecycle: {
        start: async ({ data, utils }) => {
            const profileId = data.input.body!.profileId;
            if (profileId !== undefined) {
                const rows = await utils.resources.owned({
                    resource: "browseruse/browser-profile",
                    externalId: profileId,
                });
                if (rows.length === 0) {
                    return {
                        kind: "COMPLETED",
                        httpStatus: 404,
                        output: {
                            detail: 'profile "' + profileId +
                                '" is not owned by this workspace',
                        },
                    };
                }
            }
            const res = await utils.request();
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
