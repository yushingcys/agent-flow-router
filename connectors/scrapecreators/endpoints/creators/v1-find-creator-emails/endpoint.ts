// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Creators: Find Creator Emails",
        summary:
            "Accepts a supported platform and creator handle, using the same verified social-profile discovery flow as Find Social Profiles.",
        description:
            "Accepts a supported platform and creator handle, using the same verified social-profile discovery flow as Find Social Profiles. Supported starting platforms are Instagram, TikTok, YouTube, X/Twitter, and Facebook. A leading @ is optional; YouTube also accepts channel IDs. Scans publicly listed profile bios and contact links, recognized link-in-bio pages, and a bounded set of creator-declared public website pages. Other accounts are scanned only when explicitly linked or verified through reciprocal profile links or shared owner-controlled websites. Returns deduplicated email addresses with available public source URLs and source types. URLs from internal-only sources are omitted from email provenance and scan diagnostics; an email found only through those sources has an empty sources array. Partial and limited-scan flags still reflect the complete scan. Addresses may belong to the creator, their management, or a booking contact; the endpoint does not guess addresses or verify mailbox deliverability. Login-only contact details and private account data are not accessed. A successful lookup with no publicly listed email returns an empty emails array. Optional failed or timed-out scans are reported with partial results and diagnostics, so an empty partial result is not proof that no address exists. Successful live lookups cost 1 credit when emails is empty, including successful partial empty results, and 10 credits when any email is returned. Cache hits cost 0 credits. Missing ...",
        docsUrl: "https://docs.scrapecreators.com/v1/find-creator-emails",
        categories: ["people-enrichment"],
    },
    request: { method: "GET", path: "/v1/find-creator-emails" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    label: "base request",
                    description:
                        "1 credit for a live lookup that finds no email",
                    consumes: { credit: "default", amount: 1 },
                },
                emails_found: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "email found surcharge",
                    description:
                        "+9 credits (10 total) when at least one email is returned",
                    consumes: { credit: "default", amount: 9 },
                },
            },
        },
        estimate: () => ({ counts: { emails_found: 1 } }),
        evidence: ({ data, utils }) => ({
            counts: (utils.json.optionalLen(data.output, "$.emails") ?? 0) > 0
                ? { emails_found: 1 }
                : {},
        }),
    },
});
