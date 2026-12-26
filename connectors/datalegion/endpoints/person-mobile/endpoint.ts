import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { personNotes, zPersonLookupBody } from "../../schema/person.ts";

/**
 * POST /person/enrich narrowed to one kind of contact with the vendor's own
 * `required_fields` (a match without it is filtered out and not billed) and
 * `include_fields`. Data Legion sells no cheaper contact-only credit, so it
 * draws one Person Base with Contact Data credit.
 */
export default defineEndpoint({
    meta: {
        displayName: "Find Mobile Phone",
        summary: "Find a person's mobile phone number.",
        description:
            "Look up one person by LinkedIn URL, email, phone, or name and company, and get their current mobile (`mobile_phone`) with the rated `phones` list behind it. A person with no known mobile is a 404 and costs nothing.",
        docsUrl:
            "https://www.datalegion.ai/docs/api-reference/person-enrichment",
        categories: ["people-enrichment"],
        notes: [
            ...personNotes,
            "The API key's account must hold a contact-data person product " +
            "(Person Base (PII)): the lookup draws one of its credits per " +
            "person found.",
        ],
    },
    endpoint: "/person/mobile",
    request: { method: "POST", path: "/person/enrich" },
    input: {
        schema: { body: zPersonLookupBody },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                required_fields: "mobile_phone OR phones.type:mobile",
                include_fields:
                    "legion_id,full_name,linkedin_url,mobile_phone,phones",
            }),
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "people found",
            consumes: { credit: "person_base_contact", amount: 1 },
        },
    },
});
