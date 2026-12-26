import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /companies/{company} */
export default defineEndpoint({
    meta: {
        displayName: "Get Company",
        summary:
            "Get a public company's identifiers, listings and listing history.",
        description:
            "The issuer profile behind podcast mentions: SEC CIK, every open " +
            "listing, dated listing history, status and security type.",
        categories: ["podcasts", "equities"],
    },
    request: { method: "GET", path: "/companies/{company}" },
    input: { schema: { pathParams: zPathParams } },
});
