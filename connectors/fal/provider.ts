import { defineProvider } from "@shared/core";

/**
 * fal (fal.ai) - hosted image, video and audio models behind one queue API.
 * A CURATED set, not the whole gallery: models other connectors do not sell
 * directly. Each model's schema and price come from its own page
 * (`https://fal.ai/models/<model>/llms.txt` and its queue OpenAPI).
 *
 * Every model runs the same lifecycle:
 *   - start: `POST https://queue.fal.run/<model>` answers `request_id`.
 *   - poll: `GET /<owner>/<app>/requests/{id}/status`. The request routes take
 *     the owner and the app ONLY: `fal-ai/flux-pro/kontext` is read under
 *     `fal-ai/flux-pro`, and the full model path answers 405. COMPLETED also
 *     covers failures, so the result is always fetched: it answers with the
 *     model's own status and body.
 *   - no stop: cancelling only removes a request that is still queued; one
 *     that runs may still finish, and bill. We do not advertise what we
 *     cannot honor.
 *
 * fal documents no idempotency key for the queue: a host-side retry of the
 * start tick submits (and bills) a second request.
 *
 * BILLING: fal returns no charge with the result, so there is no
 * `usage.consolidate` and each endpoint's rate card settles. Most models are
 * priced in dollars per output. BiRefNet and AuraSR bill GPU-A100 compute
 * seconds, for which fal publishes no public rate, so they draw their own
 * pool in the unit fal meters.
 */
export default defineProvider({
    name: "fal",
    meta: {
        displayName: "fal",
        summary:
            "Hosted media models: FLUX image generation and editing, background removal, upscaling, and sound for video.",
        description: "A curated set of high-demand models on fal's hosted " +
            "queue: FLUX1.1 [pro] ultra for photoreal images at up to 2K, " +
            "FLUX.1 Kontext for editing a picture with plain " +
            "instructions, BiRefNet for background removal, Clarity and " +
            "AuraSR for upscaling, and MMAudio for adding matching sound to " +
            "a silent video. Priced per output, with nothing charged for " +
            "server errors or queue time.",
        homepageUrl: "https://fal.ai",
        docsUrl: "https://fal.ai/docs",
        categories: ["image-generation"],
        notes: [
            "Every request is queued: the run polls until fal finishes, " +
            "usually within seconds for images, longer when a model has to " +
            "warm up.",
            "Source files must be public https:// URLs; inline base64 is " +
            "not accepted.",
            "Result URLs are public to anyone who has them. Download what " +
            "you need to keep.",
        ],
    },
    auth: {
        // fal's scheme word is `Key`, not `Bearer`
        inject: ({ data }) => ({
            ...data.request,
            headers: {
                ...data.request.headers,
                Authorization: "Key " + data.params.apiKey,
            },
        }),
    },
    request: { baseUrl: "https://queue.fal.run" },
    // fal retries a crashed runner up to 10 times before it gives up
    timeouts: { requestMs: 60_000, runMs: 1_800_000, pollMs: 3_000 },
    lifecycle: {
        start: async ({ utils, logger }) => {
            const res = await utils.request();
            if (res.status < 200 || res.status >= 300) {
                // refused before it was queued: DATA, zero-billed
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const requestId = utils.json.optionalStr(res.body, "$.request_id");
            if (requestId === undefined || requestId === "") {
                throw Object.assign(
                    new Error("fal submit returned no request_id"),
                    { retriable: false },
                );
            }
            logger.debug("fal request queued", { requestId });
            return { kind: "RUNNING", state: { externalRunId: requestId } };
        },
        poll: async ({ data, utils, logger }) => {
            const requestId = data.lifecycle.state.externalRunId;
            if (requestId === undefined) {
                throw Object.assign(
                    new Error("fal poll without externalRunId in state"),
                    { retriable: false },
                );
            }
            // https: / "" / queue.fal.run / <owner> / <app>
            const requestUrl =
                data.request.url.split("/").slice(0, 5).join("/") +
                "/requests/" + encodeURIComponent(requestId);
            const res = await utils.http({
                method: "GET",
                url: requestUrl + "/status",
            });
            if (res.status < 200 || res.status >= 300) {
                // the request is still queued or running, and will bill
                throw new Error("fal status returned " + String(res.status));
            }
            const status = utils.json.optionalStr(res.body, "$.status");
            if (status !== "COMPLETED") {
                return {
                    kind: "RUNNING",
                    state: {
                        externalRunId: requestId,
                        ...(status !== undefined ? { stage: status } : {}),
                    },
                };
            }
            const failed =
                utils.json.optionalGet(res.body, "$.error") !== undefined;
            const result = await utils.http({ method: "GET", url: requestUrl });
            const ok = result.status >= 200 && result.status < 300;
            if (!ok && !failed && result.status >= 500) {
                // the status reports a good run, so this is fal's own hiccup:
                // retry the read rather than drop a paid result
                throw new Error("fal result returned " + String(result.status));
            }
            if (!ok) {
                logger.warn("fal request failed", {
                    requestId,
                    status: result.status,
                });
                return {
                    kind: "COMPLETED",
                    httpStatus: result.status,
                    output: result.body,
                };
            }
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: utils.json.merge(result.body, {
                    request_id: requestId,
                    metrics: utils.json.optionalGet(res.body, "$.metrics") ??
                        {},
                }),
            };
        },
    },
    usage: {
        credits: {
            default: {
                label: "US dollars",
                description: "fal list prices, drawn from prepaid credits.",
            },
            a100_second: {
                label: "A100 compute seconds",
                description: "Seconds of GPU-A100 run time. fal publishes no " +
                    "public dollar rate for them.",
            },
        },
    },
});
