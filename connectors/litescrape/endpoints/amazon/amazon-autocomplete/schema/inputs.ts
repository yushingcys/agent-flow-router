import { z } from "zod";

/** GET /amazon/autocomplete query (https://litescrape.com/docs/amazon-autocomplete, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonAutocompleteQuery = z.object({
    k: z.string().min(1).describe("Partial search text to complete."),
    amazon_domain: z.string().describe(
        "Amazon storefront hostname. Default 'amazon.com'.",
    ).optional(),
    amazon_department: z.string().min(1).regex(/^[a-zA-Z0-9_-]+$/).describe(
        "Department alias used to narrow suggestions; aps searches all departments. Default 'aps'.",
    ).optional(),
}).strict();
