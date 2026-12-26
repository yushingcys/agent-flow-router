import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { taskLifecycle } from "../../lifecycle.ts";
import { zFindEmailBody } from "./schema/inputs.ts";

/** POST /v2/contact/email - a person's email addresses. */
export default defineEndpoint({
    meta: {
        displayName: "Find Email",
        summary: "Find a person's verified work or personal email address.",
        description:
            "Find email addresses for a person given by LinkedIn URL, " +
            "Reverse Contact id, or name and company domain. Every " +
            "address returned has been verified. data.result lists the " +
            "addresses found, each with its value and type (professional " +
            "or personal).",
        docsUrl: "https://docs.reversecontact.com/endpoints/contact-email",
        categories: ["people-enrichment"],
        notes: [
            "Billed on what is found, not on emailType: 10 credits for a " +
            "professional email, 30 for a personal one, 40 when an 'any' " +
            "lookup finds both. Nothing found (404) is free.",
            "Usually under 15 seconds, but the vendor gives no upper " +
            "bound: it can take tens of minutes.",
        ],
    },
    request: { method: "POST", path: "/v2/contact/email" },
    input: { schema: { body: zFindEmailBody } },
    lifecycle: taskLifecycle,
    timeouts: { runMs: 900_000 },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                professional: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "professional email found",
                    consumes: { credit: "default", amount: 10 },
                },
                personal: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "personal email found",
                    consumes: { credit: "default", amount: 30 },
                },
            },
        },
        // omitted emailType means professional (vendor docs)
        estimate: ({ data }) => {
            const type = data.input.body.emailType;
            return {
                counts: {
                    professional: type === "personal" ? 0 : 1,
                    personal: type === "personal" || type === "any" ? 1 : 0,
                },
            };
        },
        // one charge per KIND found, however many addresses came back
        evidence: ({ data, utils }) => {
            const found = utils.json.optionalGet(data.output, "$.data.result");
            const types = (Array.isArray(found) ? found : []).map((email) =>
                utils.json.optionalGet(email, "$.type")
            );
            return {
                counts: {
                    professional: types.includes("professional") ? 1 : 0,
                    personal: types.includes("personal") ? 1 : 0,
                },
            };
        },
    },
});
