import { type Json, Unit, UsageModelKind } from "@shared/core";

/** Dollars per output megapixel (1,000,000 pixels), each image rounded up.
 *  fal publishes the rate but not its rounding for these models, so the
 *  rounding is ours. */
export const perMegapixel = (amount: number) => ({
    kind: UsageModelKind.PER_UNIT,
    unit: Unit.RESULT,
    label: "megapixels",
    description: "output megapixels, rounded up per image",
    consumes: { credit: "default", amount },
} as const);

/** Megapixels of the returned `image` or `images`. An image without a size
 *  counts as one. */
export const countMegapixels = (
    { data, utils }: {
        data: { output: Json };
        utils: {
            json: {
                optionalGet(v: Json, path: string): Json | undefined;
                optionalNum(v: Json, path: string): number | undefined;
            };
        };
    },
) => {
    const list = utils.json.optionalGet(data.output, "$.images");
    const one = utils.json.optionalGet(data.output, "$.image");
    const images = Array.isArray(list) ? list : one ? [one] : [];
    let total = 0;
    for (const image of images) {
        const width = utils.json.optionalNum(image, "$.width") ?? 1;
        const height = utils.json.optionalNum(image, "$.height") ?? 1;
        total += Math.ceil(width * height / 1_000_000);
    }
    return { counts: { RESULT: total } };
};
