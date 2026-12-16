import { defineEndpoint } from "@shared/core";
import { zBrandDomainPathParams } from "./schema/inputs.ts";

/** GET /v2/brands/{domain} — full brand kit + firmographics (1 credit). */
export default defineEndpoint({
    meta: {
        displayName: "Get Brand by Domain",
        summary:
            "Full brand kit (logos, colors, fonts, images) and firmographics for a domain.",
        description:
            "Retrieve a company's complete Brandfetch profile by website domain " +
            "(e.g. `stripe.com`) or identifier: official logos in light/dark " +
            "themes (SVG, PNG, WebP), brand color palette with hex codes, " +
            "typography/fonts, banner images, social links, description, and " +
            "firmographic metadata (industries, employees, founded year, " +
            "headquarters location). Ideal for pitch decks, market maps, and " +
            "competitive intelligence.",
        docsUrl: "https://docs.brandfetch.com/reference/brand-api",
        categories: ["company-enrichment", "domain-intelligence"],
        notes: [
            "Consumes 1 Brandfetch API credit per successful lookup.",
            "Returns 404 when no brand record exists for the given domain.",
        ],
    },
    endpoint: "/v2/brands/{domain}",
    request: { method: "GET", path: "/v2/brands/{domain}" },
    input: { schema: { pathParams: zBrandDomainPathParams } },
});
