import type { LifecycleUtils } from "@shared/core";

/** The one /v1/monitor call, with cloro's own meter carried into state for
 *  usage.consolidate. `X-Credits-Charged` can be fractional (ChatGPT
 *  products cost 0.5 each); a missing or malformed value is left out, so
 *  the rate card settles. The sync engines run it as `start`, the slow
 *  assistants as their first `poll`. */
export const relay = async ({ utils }: { utils: LifecycleUtils }) => {
    const response = await utils.request();
    const raw = response.headers["x-credits-charged"];
    const parsed = raw !== undefined && /^\d+(\.\d+)?$/.test(raw.trim())
        ? Number(raw)
        : undefined;
    const creditsCharged =
        parsed !== undefined && parsed <= Number.MAX_SAFE_INTEGER
            ? parsed
            : undefined;
    return {
        kind: "COMPLETED" as const,
        httpStatus: response.status,
        output: response.body,
        ...(creditsCharged !== undefined
            ? { state: { data: { creditsCharged } } }
            : {}),
    };
};
