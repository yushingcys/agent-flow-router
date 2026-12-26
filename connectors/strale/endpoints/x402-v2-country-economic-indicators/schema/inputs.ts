import { z } from "zod";

/** Strale `country-economic-indicators` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    country_code: z.string().describe(
        "ISO 2-letter or 3-letter country code (e.g. SE, US, DE, SWE)",
    ),
    indicators: z.array(z.string()).describe(
        "Optional list of indicator keys to fetch instead of the default set. Valid keys: gdp_usd, gdp_growth_percent, gdp_per_capita_usd, inflation_percent, unemployment_percent, population, gni_per_capita_usd, exports_percent_gdp, imports_percent_gdp, fdi_inflow_percent_gdp",
    ).optional(),
    year: z.string().describe(
        "Optional specific 4-digit year (default is most recent available)",
    ).optional(),
});
