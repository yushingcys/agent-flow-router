import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zLiveProfileBody } from "./schema/inputs.ts";

/** POST /v1/linkedin-live-fetch/profile/single - a profile read now. */
export default defineEndpoint({
    meta: {
        displayName: "Live LinkedIn Profile",
        summary:
            "Fetch a person's LinkedIn profile live from a slug, URL, URN " +
            "or user id.",
        description:
            "Read one LinkedIn profile at the time of the request: name, " +
            "headline, summary, experience, education, skills, " +
            "certifications, location, follower and connection counts. " +
            "output.found says whether the profile exists. Emails and " +
            "phone numbers are not included: use /contact-details/lite.",
        docsUrl: "https://api.fiber.ai/ai-docs/profileLiveEnrich.md",
        categories: ["linkedin", "people-enrichment"],
        notes: [
            "2 credits per profile fetched.",
            "output.isCached404 is true when LinkedIn no longer has the " +
            "profile and saved data was returned.",
        ],
    },
    request: { method: "POST", path: "/linkedin-live-fetch/profile/single" },
    input: { schema: { body: zLiveProfileBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "profiles fetched",
            consumes: { credit: "default", amount: 2 },
        },
        estimate: () => ({ counts: { RESULT: 1 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT:
                    utils.json.optionalGet(data.output, "$.output.found") ===
                            true
                        ? 1
                        : 0,
            },
        }),
    },
});
