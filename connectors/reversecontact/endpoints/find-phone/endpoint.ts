import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { taskLifecycle } from "../../lifecycle.ts";
import { zFindPhoneBody } from "./schema/inputs.ts";

/** POST /v2/contact/phone - a person's phone numbers. */
export default defineEndpoint({
    meta: {
        displayName: "Find Phone",
        summary: "Find a person's phone number.",
        description: "Find phone numbers for a person given by LinkedIn URL, " +
            "Reverse Contact id, or name and company domain. data.result " +
            "lists the numbers found.",
        docsUrl: "https://docs.reversecontact.com/endpoints/contact-phone",
        categories: ["people-enrichment"],
        notes: [
            "100 credits when a number is found; nothing found (404) is " +
            "free.",
            "Usually under 15 seconds, but the vendor gives no upper " +
            "bound: it can take tens of minutes.",
        ],
    },
    request: { method: "POST", path: "/v2/contact/phone" },
    input: { schema: { body: zFindPhoneBody } },
    lifecycle: taskLifecycle,
    timeouts: { runMs: 900_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "lookups that found a number",
            consumes: { credit: "default", amount: 100 },
        },
        estimate: () => ({ counts: { RESULT: 1 } }),
        // one charge per lookup, however many numbers came back
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: (utils.json.optionalLen(data.output, "$.data.result") ??
                        0) > 0
                    ? 1
                    : 0,
            },
        }),
    },
});
