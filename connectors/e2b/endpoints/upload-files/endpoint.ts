import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zFilePath, zSandboxPath } from "../../schema/common.ts";

/** Write a file through envd's `POST /files`, multipart. Connecting first
 *  resumes a paused sandbox and gives its current tokens. */
export default defineEndpoint({
    meta: {
        displayName: "Upload File",
        summary: "Write a file into a sandbox you own.",
        description: "Put a file into your sandbox. Missing folders are " +
            "created and an existing file is replaced. Resumes a paused " +
            "sandbox and leaves it running.",
        docsUrl: "https://docs.e2b.dev/filesystem/upload",
        categories: ["virtual-machines"],
        notes: [
            "To fetch a file from the web or write plain text, running " +
            "code in the sandbox is simpler.",
        ],
    },
    endpoint: "/sandboxes/{id}/files/upload",
    request: { method: "POST", path: "/v2/sandboxes/{id}/connect" },
    input: {
        schema: {
            pathParams: zSandboxPath,
            body: z.object({
                path: zFilePath,
                content_base64: z.string().regex(/^[A-Za-z0-9+/]*={0,2}$/)
                    .describe("The file's bytes, base64-encoded."),
            }).strict(),
        },
    },
    timeouts: { requestMs: 60_000, runMs: 130_000 },
    resources: { uses: [{ id: "e2b/sandbox", key: "$.pathParams.id" }] },
    lifecycle: {
        start: async ({ data, utils }) => {
            const $ = utils.json;
            const body = data.input.body!;
            const box = await utils.request({ body: { timeout: 60 } });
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
                method: "POST",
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
                queryParams: { path: body.path },
                bodyEncoding: "multipart",
                body: {
                    file: {
                        base64: body.content_base64,
                        filename: body.path.split("/").slice(-1)[0],
                    },
                },
            });
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: Array.isArray(res.body) && res.body.length > 0
                    ? res.body[0]
                    : res.body,
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
