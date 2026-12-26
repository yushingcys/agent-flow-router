import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `food-safety-rating-uk`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "UK Food Hygiene Rating",
        summary:
            "Look up UK food hygiene ratings from the Food Standards Agency by business name and place. Returns ratings, scores and addresses.",
        description:
            "Look up UK food hygiene ratings from the Food Standards Agency by business name and place. Returns ratings, scores and addresses. Source: Food Standards Agency (FSA) Ratings API (UK Government).",
        categories: ["government-data"],
    },
    endpoint: "/x402/v2/food-safety-rating-uk",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "food-safety-rating-uk",
                inputs: data.input.body ?? {},
                max_price_cents: 5,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
