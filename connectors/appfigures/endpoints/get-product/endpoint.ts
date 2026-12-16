import { defineEndpoint } from "@shared/core";
import { zProductPathParams, zProductQueryParams } from "./schema/inputs.ts";

/** GET /v2/products/{id} — single app metadata by Appfigures product ID. */
export default defineEndpoint({
    meta: {
        displayName: "Get Product Metadata",
        summary:
            "Retrieve full metadata for a single mobile app by Appfigures product ID.",
        description:
            "Fetch detailed metadata for a specific app using its Appfigures " +
            "product ID: app name, developer, store, bundle/vendor identifier, " +
            "version, release and update dates, price, icon, categories, " +
            "supported devices, and optional localized descriptions and " +
            "screenshots (`meta: true`).",
        docsUrl: "https://docs.appfigures.com/api/reference/v2/products",
        categories: ["app-stores"],
        notes: [
            "Returns 404 when the product ID does not exist or is not accessible to the account.",
        ],
    },
    endpoint: "/products/{id}",
    request: { method: "GET", path: "/products/{id}" },
    input: {
        schema: {
            pathParams: zProductPathParams,
            queryParams: zProductQueryParams,
        },
    },
});
