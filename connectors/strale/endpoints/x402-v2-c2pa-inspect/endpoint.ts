import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `c2pa-inspect`, EUR 0.10. */
export default defineEndpoint({
    meta: {
        displayName: "C2PA Content Credentials",
        summary:
            "Read the C2PA Content Credentials in a media file: verify the signature and show the tool that made it, the signer, edits, and any AI-generation flags.",
        description:
            "Read the C2PA Content Credentials in a media file: verify the signature and show the tool that made it, the signer, edits, and any AI-generation flags. Source: c2pa-rs (Adobe Content Authenticity Initiative reference implementation).",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/c2pa-inspect",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "c2pa-inspect",
                inputs: data.input.body ?? {},
                max_price_cents: 10,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.1 },
        },
    },
});
