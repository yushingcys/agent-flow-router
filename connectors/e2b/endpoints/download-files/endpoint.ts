import { z } from "zod";
import { defineEndpoint, type Json, UsageModelKind } from "@shared/core";
import { zFilePath, zSandboxPath } from "../../schema/common.ts";

/** Read a file through envd's `GET /files`. Connecting first resumes a
 *  paused sandbox and gives its current tokens. */
export default defineEndpoint({
    meta: {
        displayName: "Download File",
        summary: "Read a file from a sandbox you own.",
        description: "Get a file out of your sandbox, inline: its bytes as " +
            "`content_base64`. Resumes a paused sandbox and leaves it " +
            "running.",
        docsUrl: "https://docs.e2b.dev/filesystem/download",
        categories: ["virtual-machines"],
    },
    endpoint: "/sandboxes/{id}/files/download",
    request: { method: "POST", path: "/v2/sandboxes/{id}/connect" },
    input: {
        schema: {
            pathParams: zSandboxPath,
            queryParams: z.object({ path: zFilePath }).strict(),
        },
    },
    timeouts: { requestMs: 60_000, runMs: 130_000 },
    resources: { uses: [{ id: "e2b/sandbox", key: "$.pathParams.id" }] },
    lifecycle: {
        start: async ({ data, utils }) => {
            const $ = utils.json;
            const path = String(
                (data.input.queryParams as Record<string, unknown>).path,
            );
            const box = await utils.request({
                body: { timeout: 60 },
                queryParams: {},
            });
            if (box.status < 200 || box.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: box.status,
                    output: box.body,
                };
            }
            const domain = $.optionalGet(box.body, "$.domain");
            const access = $.optionalGet(box.body, "$.envdAccessToken");
            const traffic = $.optionalGet(box.body, "$.trafficAccessToken");
            const res = await utils.http({
                method: "GET",
                url: "https://49983-" + $.str(box.body, "$.sandboxID") + "." +
                    (typeof domain === "string" ? domain : "e2b.app") +
                    "/files",
                headers: {
                    ...(typeof access === "string"
                        ? { "x-access-token": access }
                        : {}),
                    ...(typeof traffic === "string"
                        ? { "e2b-traffic-access-token": traffic }
                        : {}),
                },
                queryParams: { path },
            });
            if (res.status < 200 || res.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const bytes = $.optionalGet(res.body, "$.base64");
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: (typeof bytes === "string"
                    ? { path, content_base64: bytes }
                    // a text content type arrives decoded, JSON parsed
                    : {
                        path,
                        content: typeof res.body === "string"
                            ? res.body
                            : res.body === null
                            ? ""
                            : JSON.stringify(res.body),
                    }) as Json,
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
