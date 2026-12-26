import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `image-resize`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Image Resize",
        summary:
            "Resize, crop and convert PNG, JPEG and WebP images, with the size, quality and fit you set.",
        description:
            "Resize, crop and convert PNG, JPEG and WebP images, with the size, quality and fit you set. Source: Algorithmic (image processing, no external data).",
        categories: ["data-processing"],
    },
    endpoint: "/x402/v2/image-resize",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "image-resize",
                inputs: data.input.body ?? {},
                max_price_cents: 3,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});
