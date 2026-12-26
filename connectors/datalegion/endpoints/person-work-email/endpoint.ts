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
        displayName: "Find Work Email",
        summary: "Find a person's current work email.",
        description:
            "Look up one person by LinkedIn URL, email, phone, or name and company, and get their current work email (`work_email`) with the rated `emails` list behind it. A person with no known work email is a 404 and costs nothing.",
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
    endpoint: "/person/work-email",
    request: { method: "POST", path: "/person/enrich" },
    input: {
        schema: { body: zPersonLookupBody },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                required_fields: "work_email",
                include_fields:
                    "legion_id,full_name,linkedin_url,work_email,emails",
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
