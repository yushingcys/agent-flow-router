import { defineEndpoint } from "@shared/core";
import { zBusinessUnitPath } from "../../schema/common.ts";

/** GET /v1/business-units/{businessUnitId} - one business's profile. */
export default defineEndpoint({
    meta: {
        displayName: "Get Business Profile",
        summary: "Get a business's TrustScore, star rating, review breakdown " +
            "and profile.",
        description: "Read one business's Trustpilot profile: TrustScore and " +
            "stars, number of reviews in total and per star, categories, " +
            "whether the profile is claimed and active, description, " +
            "address, contact details, website and social links.",
    },
    request: { method: "GET", path: "/business-units/{businessUnitId}" },
    input: { schema: { pathParams: zBusinessUnitPath } },
});
