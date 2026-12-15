import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zFaceSearchBody } from "./schema/inputs.ts";

/**
 * Nuwa Face Search — `POST /api/v1/face-search` (multipart upload → HTTP 202
 * with `search_id`), polled via `GET /api/v1/face-search/{search_id}` until
 * `status === "completed"`.
 *
 * Billed flat 10 Nuwa credits per completed search (polling is free).
 */
export default defineEndpoint({
    meta: {
        displayName: "Nuwa Face Search",
        summary:
            "Reverse-search a face image across the open web and return top 10 matching profiles with scores and URLs.",
        description:
            "Query the Nuwa Visual Identity Graph by uploading a face image " +
            "(JPEG, PNG, or WebP up to 10 MB as { base64, contentType, " +
            "filename }). Runs asynchronously (typically 15-60 seconds) and " +
            "returns the top 10 web matches ranked by confidence score " +
            "(0-100), each with source URL and face thumbnail. Suited for " +
            "identity verification, compliance & KYC, due diligence, and " +
            "open-source intelligence (OSINT). Costs 10 Nuwa credits per call.",
        docsUrl:
            "https://gateway.nuwa.world/docs#tag/face-search/POST/api/v1/face-search",
        categories: ["people-enrichment", "image-search"],
        notes: [
            "Search is asynchronous (typically 15-60 seconds) — poll the run " +
            "rather than blocking.",
            "Pass `image` as { base64, contentType, filename } (JPEG, PNG, or " +
            "WebP, max 10 MB). Images without a detectable face return HTTP " +
            "400 and cost nothing.",
            "Polling is free; completed searches bill 10 Nuwa credits.",
        ],
    },
    endpoint: "/v1/face-search",
    request: { method: "POST", path: "/api/v1/face-search" },
    input: { schema: { body: zFaceSearchBody } },
    lifecycle: {
        start: async ({ utils, logger }) => {
            const res = await utils.request({ bodyEncoding: "multipart" });
            if (res.status < 200 || res.status >= 300) {
                const code = utils.json.optionalGet(res.body, "$.error.code");
                const quota = res.status === 429 &&
                    (code === "QUOTA_EXCEEDED" ||
                        code === "INSUFFICIENT_CREDITS");
                return {
                    kind: "COMPLETED",
                    httpStatus: quota ? 402 : res.status,
                    providerHttpStatus: res.status,
                    output: res.body,
                };
            }
            const searchId = utils.json.optionalGet(res.body, "$.search_id");
            if (typeof searchId !== "string" || searchId === "") {
                throw Object.assign(
                    new Error("Nuwa face-search submit returned no search_id"),
                    { retriable: false },
                );
            }
            logger.debug("nuwa face-search submitted", { searchId });
            return { kind: "RUNNING", state: { externalRunId: searchId } };
        },
        poll: async ({ data, utils, logger }) => {
            const searchId = data.lifecycle.state.externalRunId;
            if (searchId === undefined) {
                throw Object.assign(
                    new Error("nuwa poll without externalRunId in state"),
                    { retriable: false },
                );
            }
            const res = await utils.http({
                method: "GET",
                path: "/api/v1/face-search/" + encodeURIComponent(searchId),
            });
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "Nuwa face-search poll returned " + String(res.status),
                );
            }
            const status = utils.json.optionalGet(res.body, "$.status");
            if (status === "completed") {
                return {
                    kind: "COMPLETED",
                    httpStatus: 200,
                    providerHttpStatus: res.status,
                    output: res.body,
                };
            }
            if (status === "failed" || status === "error") {
                logger.warn("nuwa face-search reached terminal failure", {
                    searchId,
                    status,
                });
                return {
                    kind: "COMPLETED",
                    httpStatus: 500,
                    providerHttpStatus: res.status,
                    output: res.body,
                };
            }
            return {
                kind: "RUNNING",
                state: {
                    externalRunId: searchId,
                    ...(typeof status === "string" ? { stage: status } : {}),
                },
            };
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 10 },
            label: "face search",
            description: "10 Nuwa credits per face search",
        },
    },
});
