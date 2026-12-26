import { defineEndpoint, type Json } from "@shared/core";
import { zTablePath } from "../../schema/common.ts";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /datatables/{publisher}/{table}.json */
export default defineEndpoint({
    meta: {
        displayName: "Get Table Rows",
        summary: "Read rows from a Nasdaq Data Link table, filtered by column.",
        description: "Rows come back as arrays in the order of " +
            "`datatable.columns`, unsorted. Read " +
            "nasdaq#datatables/{publisher}/{table}/metadata first to see " +
            "the columns and which of them you can filter on.",
        categories: ["financial-data", "equities"],
        notes: ["`meta.next_cursor_id` null means the last page."],
    },
    endpoint: "/datatables/{publisher}/{table}",
    request: { method: "GET", path: "/datatables/{publisher}/{table}.json" },
    input: {
        schema: {
            pathParams: zTablePath,
            queryParams: zQueryParams.required({ per_page: true }),
        },
        toRequest: ({ data }) => {
            const { filters, columns, per_page, cursor_id } =
                data.input.queryParams ?? {};
            return {
                ...data.input,
                queryParams: {
                    ...(filters as Record<string, Json> | undefined ?? {}),
                    ...(columns !== undefined
                        ? { "qopts.columns": columns }
                        : {}),
                    "qopts.per_page": per_page,
                    ...(cursor_id !== undefined
                        ? { "qopts.cursor_id": cursor_id }
                        : {}),
                } as Record<string, Json>,
            };
        },
    },
});
