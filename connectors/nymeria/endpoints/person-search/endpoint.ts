import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zNymeriaPersonSearchQueryParams } from "./schema/inputs.ts";

const shape = zNymeriaPersonSearchQueryParams.shape;

/** GET /v4/person/search — search people by name, title, company, location, or industry. */
export default defineEndpoint({
    meta: {
        displayName: "Search People",
        summary:
            "Search Nymeria's people database by name, job title, company, location, country, or industry.",
        description:
            "Find professionals matching exact (case-insensitive) filters over " +
            "name, job title, company, geography, and industry, with optional " +
            "`exclude_*` and `require` filters. Only people with an email or " +
            "phone number are returned, each with full contact and social " +
            "profile data. Consumes 1 credit per person returned (start with a " +
            "small `limit`; default 10); empty results cost 0 credits.",
        docsUrl: "https://www.nymeria.io/docs",
        categories: ["people-enrichment"],
        notes: [
            "Billed at 1 Nymeria credit per person returned in `data[]` (`limit` defaults to 10).",
            "Empty search results settle at 0 credits; searches are all-or-nothing if remaining account credits are below the result count (402).",
        ],
    },
    request: { method: "GET", path: "/v4/person/search" },
    input: {
        schema: {
            queryParams: zNymeriaPersonSearchQueryParams.extend({
                limit: shape.limit.unwrap().default(10),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "people returned",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.queryParams.limit },
        }),
    },
});
