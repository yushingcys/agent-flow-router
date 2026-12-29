import { defineEndpoint } from "@shared/core";
import { zEngine } from "../../../schema/common.ts";
import { zGoogleLensQuery } from "./schema/inputs.ts";

/** GET /search?engine=google_lens */
export default defineEndpoint({
    meta: {
        displayName: "Find Similar Products from a Photo",
        summary:
            "Reverse image search with Google Lens: identify what is in an " +
            "image, find similar products, or find pages with that image.",
        description:
            "Run Google Lens on a photo's URL to find similar products and " +
            "pages with the exact image. Runs SerpApi's `google_lens` engine. Requires `url`, `type`.",
        docsUrl: "https://serpapi.com/google-lens-api",
        categories: ["image-search"],
    },
    endpoint: "/google/lens",
    request: { method: "GET", path: "/search" },
    input: {
        schema: {
            queryParams: zGoogleLensQuery.extend({
                engine: zEngine("google_lens"),
            }),
        },
    },
});
