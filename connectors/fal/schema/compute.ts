import { type Json, Unit, UsageModelKind } from "@shared/core";

/** Models fal bills by GPU time instead of by output. */
export const perComputeSecond = {
    kind: UsageModelKind.PER_UNIT,
    unit: Unit.SECOND,
    label: "A100 compute seconds",
    description: "run time on a GPU-A100, rounded up to the second",
    consumes: { credit: "a100_second", amount: 1 },
} as const;

/** Nothing in the request sets the run time, and fal documents no ceiling. */
export const estimateComputeSeconds = () => ({ counts: {} });

/** `metrics.inference_time` of the finished request, which the provider's
 *  poll copies onto the output. */
export const countComputeSeconds = (
    { data, utils, logger }: {
        data: { output: Json };
        utils: {
            json: {
                optionalNum(v: Json, path: string): number | undefined;
            };
        };
        logger: { warn(message: string): void };
    },
) => {
    const seconds = utils.json.optionalNum(
        data.output,
        "$.metrics.inference_time",
    );
    if (seconds === undefined) {
        logger.warn("fal request finished without an inference time");
        return { counts: {} };
    }
    return { counts: { SECOND: seconds } };
};
