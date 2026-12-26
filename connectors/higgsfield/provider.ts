import { z } from "zod";
import { defineProvider } from "@shared/core";

/**
 * Higgsfield (docs.higgsfield.ai) - its OWN video models only: Cinema Studio
 * for camera-directed shots and Genjutsu for keeping a character's look over
 * a source video's motion. The Kling, Seedance, Wan, Hailuo and Grok models
 * it also hosts are sold directly by other connectors.
 *
 * The API lives on `api.higgsfield.ai`. `open.higgsfield.ai` is the web
 * console, not an API host.
 *
 *   - start: ask `/estimate/<model>` for the price, then submit. The estimate
 *     is free, takes the same body, and answers for our own account, so it
 *     also rejects bad input before anything is submitted. No price, no run:
 *     the finished request reports no charge, and Genjutsu bills by the
 *     length of a source video nothing else tells us.
 *   - the submit carries `Idempotency-Key: {runId}`, so a host-side retry of
 *     the start tick gets the first request back instead of a second charge.
 *   - poll: `GET /requests/{id}/status`. A failed GET throws (retriable).
 *     `failed`, `nsfw` and `canceled` are refunded and settle as errors.
 *   - no stop: only a request that is still queued can be canceled. We do not
 *     advertise what we cannot honor.
 */
export default defineProvider({
    name: "higgsfield",
    meta: {
        displayName: "Higgsfield",
        summary:
            "Camera-directed AI video and character-consistent motion transfer, object swap and restyling.",
        description: "Higgsfield's own video models. Cinema Studio 4.0 " +
            "makes 4 to 30 second shots from text or reference images, " +
            "videos and audio, with direct control of camera movement, " +
            "lens, light, era and color. Genjutsu puts your characters, " +
            "objects or a new visual style into an existing video while " +
            "keeping its motion and framing.",
        homepageUrl: "https://higgsfield.ai",
        docsUrl: "https://docs.higgsfield.ai/docs",
        categories: ["video-generation"],
        notes: [
            "Generation is asynchronous and can take several minutes.",
            "Media must be public https:// URLs that download without " +
            "cookies or headers.",
            "The result's files are deleted at expires_at, 7 days after the " +
            "request finishes. Download what you need to keep.",
            "Failed and moderated requests cost nothing.",
        ],
    },
    auth: {
        credentials: z.object({
            keyId: z.string().min(1),
            keySecret: z.string().min(1),
        }),
        inject: ({ data }) => ({
            ...data.request,
            headers: {
                ...data.request.headers,
                Authorization: "Key " + data.params.keyId + ":" +
                    data.params.keySecret,
            },
        }),
    },
    request: { baseUrl: "https://api.higgsfield.ai" },
    timeouts: { requestMs: 60_000, runMs: 3_600_000, pollMs: 10_000 },
    lifecycle: {
        state: z.object({
            /** What Higgsfield said this request costs our account. */
            usd: z.number(),
        }),
        start: async ({ data, utils, logger }) => {
            const url = data.request.url;
            const estimate = await utils.request({
                url: url.replace(
                    "https://api.higgsfield.ai/",
                    "https://api.higgsfield.ai/estimate/",
                ),
            });
            if (estimate.status >= 500) {
                throw new Error(
                    "Higgsfield estimate returned " + String(estimate.status),
                );
            }
            if (estimate.status < 200 || estimate.status >= 300) {
                // the submit would refuse the same body: DATA, zero-billed
                return {
                    kind: "COMPLETED",
                    httpStatus: estimate.status,
                    output: estimate.body,
                };
            }
            const usd = Number(utils.json.optionalGet(estimate.body, "$.usd"));
            if (!(usd > 0)) {
                throw Object.assign(
                    new Error("Higgsfield estimate returned no price"),
                    { retriable: false },
                );
            }
            const res = await utils.request({
                headers: {
                    ...data.request.headers,
                    "Idempotency-Key": data.run.runId,
                },
            });
            if (res.status < 200 || res.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const requestId = utils.json.optionalStr(res.body, "$.request_id");
            if (requestId === undefined || requestId === "") {
                throw Object.assign(
                    new Error("Higgsfield submit returned no request_id"),
                    { retriable: false },
                );
            }
            logger.debug("higgsfield request queued", { requestId, usd });
            return {
                kind: "RUNNING",
                state: { externalRunId: requestId, data: { usd } },
            };
        },
        poll: async ({ data, utils, logger }) => {
            const state = data.lifecycle.state;
            const requestId = state.externalRunId;
            if (requestId === undefined || state.data === undefined) {
                throw Object.assign(
                    new Error("higgsfield poll without a request in state"),
                    { retriable: false },
                );
            }
            const res = await utils.http({
                method: "GET",
                path: "/requests/" + encodeURIComponent(requestId) + "/status",
            });
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "Higgsfield status returned " + String(res.status),
                );
            }
            const status = utils.json.optionalStr(res.body, "$.status");
            if (
                status === "failed" || status === "nsfw" ||
                status === "canceled"
            ) {
                logger.warn("higgsfield request did not complete", {
                    requestId,
                    status,
                });
                return {
                    kind: "COMPLETED",
                    httpStatus: status === "nsfw"
                        ? 422
                        : status === "canceled"
                        ? 409
                        : 500,
                    providerHttpStatus: res.status,
                    output: res.body,
                };
            }
            if (status !== "completed") {
                return {
                    kind: "RUNNING",
                    state: {
                        externalRunId: requestId,
                        ...(status !== undefined ? { stage: status } : {}),
                        data: state.data,
                    },
                };
            }
            const url = utils.json.optionalStr(res.body, "$.video.url");
            if (url === undefined || url === "") {
                logger.warn("higgsfield completed without a video url", {
                    requestId,
                });
            }
            return {
                kind: "COMPLETED",
                httpStatus: url ? 200 : 502,
                providerHttpStatus: res.status,
                output: res.body,
            };
        },
    },
    usage: {
        credits: {
            default: {
                label: "US dollars",
                description: "Higgsfield bills its prepaid balance in dollars.",
            },
        },
        /** The price Higgsfield quoted our account for this very request. It
         *  includes any discount, so it can sit below the list-price fold. */
        consolidate: ({ data }) => {
            const usd = data.lifecycle?.state.data?.usd;
            const credits: Record<string, number> = usd === undefined
                ? {}
                : { default: usd };
            return { credits };
        },
    },
});
