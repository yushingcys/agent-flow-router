import { defineEndpoint } from "@shared/core";
import {
    zSearchProductsPathParams,
    zSearchProductsQueryParams,
} from "./schema/inputs.ts";

/** GET /v2/products/search/{term} — search global app store catalog. */
export default defineEndpoint({
    meta: {
        displayName: "Search Products",
        summary:
            "Search mobile apps across Apple App Store and Google Play by name, developer, or bundle ID.",
        description:
            "Search Appfigures' global product catalog across iOS App Store, " +
            "Google Play, Mac, Amazon, and Windows stores by app name, " +
            "developer, or bundle identifier. Returns Appfigures product IDs, " +
            "store identifiers, developer info, icon URLs, release dates, " +
            "pricing, and optional extended metadata (`meta: true`).",
        docsUrl: "https://docs.appfigures.com/api/reference/v2/products",
        categories: ["app-stores"],
        notes: [
            "Searching public apps across the global catalog requires the Appfigures Public Data API scope.",
            "Pass returned Appfigures `id` values into `appfigures#products/{id}`, `appfigures#reports/ratings`, or `appfigures#reports/estimates`.",
        ],
    },
    endpoint: "/products/search/{term}",
    request: { method: "GET", path: "/products/search/{term}" },
    input: {
        schema: {
            pathParams: zSearchProductsPathParams,
            queryParams: zSearchProductsQueryParams,
        },
    },
});
