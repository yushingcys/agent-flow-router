import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zMatchPersonBody } from "./schema/inputs.ts";

/** POST /v1/kitchen-sink/person - people matching what is known. */
export default defineEndpoint({
    meta: {
        displayName: "Match Person",
        summary:
            "Find up to 10 people matching a name, email, company, title, " +
            "school or location.",
        description:
            "Resolve a person from whatever you know about them: LinkedIn " +
            "slug, URL or user id, Crunchbase slug, email, or a name with " +
            "a company, title, school or location. Returns the best " +
            "matches first at output.data, each with the full profile " +
            "(experience, education, skills, location, follower counts, " +
            "open-to-work flags). Give as many signals as you have: name " +
            "plus company plus LinkedIn beats any one alone.",
        docsUrl: "https://api.fiber.ai/ai-docs/KitchenSinkProfile.md",
        categories: ["people-enrichment"],
        notes: [
            "2 credits per person returned, plus 2 per person with " +
            "liveFetch; no match is free.",
            "A name alone can match many people: add a company, or set " +
            "forceCompanyMatch to require it.",
            "For someone with several concurrent roles, read every " +
            "experience marked is_current.",
        ],
    },
    request: { method: "POST", path: "/kitchen-sink/person" },
    input: {
        schema: {
            body: zMatchPersonBody.extend({
                numProfiles: zMatchPersonBody.shape.numProfiles.unwrap()
                    .default(1),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                person: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "people",
                    consumes: { credit: "default", amount: 2 },
                },
                live_fetch: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "live LinkedIn reads",
                    description: "only with liveFetch",
                    consumes: { credit: "default", amount: 2 },
                },
            },
        },
        estimate: ({ data }) => ({
            counts: {
                person: data.input.body.numProfiles,
                live_fetch: data.input.body.liveFetch
                    ? data.input.body.numProfiles
                    : 0,
            },
        }),
        evidence: ({ data, utils }) => {
            const people =
                utils.json.optionalLen(data.output, "$.output.data") ?? 0;
            return {
                counts: {
                    person: people,
                    live_fetch: data.input.body.liveFetch ? people : 0,
                },
            };
        },
    },
});
