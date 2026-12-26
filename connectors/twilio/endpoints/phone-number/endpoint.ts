import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

/**
 * `GET /v2/PhoneNumbers/{PhoneNumber}` - one number, with the data packages
 * named in `Fields`. The vendor takes a comma-separated string; here it is
 * a list, joined before the wire.
 *
 * Offered packages are the ones with a public per-request price and no
 * approval step. Left out: `sim_swap` and `call_forwarding` (carrier
 * registration, priced by contract), `identity_match` and `pre_fill`
 * (personal identity data), `reassigned_number`, `sms_pumping_risk` and
 * `phone_number_quality_score`.
 *
 * BILLING: a package is charged per request even when it finds nothing, and
 * the vendor then still answers an object for it. A package it did not run
 * (a caller name outside the US) comes back null and is free, so the
 * evidence is the non-null packages.
 */
export const zLookupQuery = z.object({
    Fields: z.array(
        z.enum([
            "validation",
            "line_type_intelligence",
            "caller_name",
            "line_status",
        ]),
    ).min(1).describe(
        "What to add to the free formatting and validity check: " +
            "line_type_intelligence (mobile, landline or VoIP, and the " +
            "carrier; $0.008), caller_name (registered name, US numbers " +
            "only; $0.01), line_status (active, reachable, unreachable or " +
            "inactive; $0.007).",
    ).optional(),
    CountryCode: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Two-letter country of a number given in national format. Without " +
            "it such a number is read as +1.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Look Up Phone Number",
        summary:
            "Check a phone number: valid, line type, carrier, caller name and whether it is active.",
        description: "Give a phone number and get its E.164 and national " +
            "format, country and validity for free. Add packages with " +
            "`Fields`: line type and carrier (tell a mobile from a landline " +
            "or VoIP number before texting it), the registered caller name " +
            "of a US number, and the line's live status on the carrier " +
            "network. Each package is charged separately; ask only for " +
            "what you need.",
        docsUrl: "https://www.twilio.com/docs/lookup/v2-api",
        categories: ["data-validation"],
        notes: [
            "An invalid number is a 200 with `valid: false` and the reasons " +
            "in `validation_errors`.",
            "A requested package is charged even when it finds no data. " +
            "caller_name on a number outside the US returns null and is " +
            "free.",
            "line_type_intelligence needs special approval for Canadian " +
            "numbers; without it the package returns an error_code.",
            "line_status is in public beta at Twilio.",
        ],
    },
    endpoint: "/phone-numbers/{phoneNumber}",
    request: { method: "GET", path: "/v2/PhoneNumbers/{phoneNumber}" },
    input: {
        schema: {
            pathParams: z.object({
                phoneNumber: z.string().min(3).describe(
                    "The number in E.164 format, e.g. +14155552671, or in " +
                        "national format with `CountryCode`.",
                ),
            }).strict(),
            queryParams: zLookupQuery,
        },
        toRequest: ({ data }) => {
            const fields = (data.input.queryParams ?? {}).Fields;
            return {
                ...data.input,
                queryParams: {
                    ...data.input.queryParams,
                    ...(Array.isArray(fields)
                        ? { Fields: fields.join(",") }
                        : {}),
                },
            };
        },
    },
    output: {
        /** Packages that were not requested come back null, and `url` is
         *  the credentialed API address of this lookup. */
        fromResponse: ({ data }) =>
            data.output !== null && typeof data.output === "object" &&
                !Array.isArray(data.output)
                ? Object.fromEntries(
                    Object.entries(data.output).filter(([key, value]) =>
                        key !== "url" && value !== null
                    ),
                )
                : data.output,
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                line_type_intelligence: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "line type and carrier",
                    consumes: { credit: "default", amount: 0.008 },
                },
                caller_name: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "caller name",
                    consumes: { credit: "default", amount: 0.01 },
                },
                line_status: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "line status",
                    consumes: { credit: "default", amount: 0.007 },
                },
            },
        },
        estimate: ({ data }) => {
            const fields = data.input.queryParams.Fields ?? [];
            return {
                counts: {
                    line_type_intelligence:
                        fields.includes("line_type_intelligence") ? 1 : 0,
                    caller_name: fields.includes("caller_name") ? 1 : 0,
                    line_status: fields.includes("line_status") ? 1 : 0,
                },
            };
        },
        evidence: ({ data, utils }) => {
            const ran = [
                "$.line_type_intelligence",
                "$.caller_name",
                "$.line_status",
            ].map((path) =>
                (utils.json.optionalGet(data.output, path) ?? null) === null
                    ? 0
                    : 1
            );
            return {
                counts: {
                    line_type_intelligence: ran[0],
                    caller_name: ran[1],
                    line_status: ran[2],
                },
            };
        },
    },
});
