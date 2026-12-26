// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Pinterest: Topic",
        summary:
            "Retrieves a public Pinterest topic by its ideas URL, returning id, name, url, search_count, updated_at, and refinements in the normal success envelope. search_count is Pinterest's native internal_search_count; its aggregation period is unspecified, so it is not monthly search volume or a unique-person count. updated_at is Pinterest's update_time converted to ISO 8601 UTC, not the separate feed refresh time. search_count is a nonnegative integer, including zero; it is null only when Pinterest explicitly returns internal_search_count: null (count unavailable). updated_at is a non-null ISO 8601 UTC string on success.",
        description:
            "Retrieves a public Pinterest topic by its ideas URL, returning id, name, url, search_count, updated_at, and refinements in the normal success envelope. search_count is Pinterest's native internal_search_count; its aggregation period is unspecified, so it is not monthly search volume or a unique-person count. updated_at is Pinterest's update_time converted to ISO 8601 UTC, not the separate feed refresh time. search_count is a nonnegative integer, including zero; it is null only when Pinterest explicitly returns internal_search_count: null (count unavailable). updated_at is a non-null ISO 8601 UTC string on success. Missing or invalid core count metadata (except explicit null) or missing or invalid core timestamp metadata returns an uncharged 500 failure. refinements contains the native ideas_klp_pivots chips as label, name, and absolute Pinterest url; [] means explicitly empty, while null means missing or malformed. Related-topic recommendations are not refinement chips.",
        docsUrl: "https://docs.scrapecreators.com/v1/pinterest/topic",
        categories: ["pinterest"],
    },
    request: { method: "GET", path: "/v1/pinterest/topic" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
