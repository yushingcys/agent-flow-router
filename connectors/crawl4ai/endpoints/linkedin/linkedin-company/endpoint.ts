// Mirrors https://api.crawl4ai.com/tools/linkedin-company, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    company: z.string().min(1).describe(
        "`company` is the slug (microsoft), the numeric company id " +
            "(1035) or the linkedin.com/company/ URL.",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "LinkedIn Company",
        summary:
            "Read one LinkedIn company page: size, industry, location and " +
            "followers.",
        description:
            "One LinkedIn company page as one row: name, tagline, industry, " +
            "size, employee count, headquarters, website, founded, " +
            "followers, About (the whole text) and the link. `company` is " +
            "the slug (microsoft), the numeric company id (1035) or the " +
            "linkedin.com/company/ URL. A numeric id is first turned into " +
            "the slug (LinkedIn shows a visitor no page for it), so it " +
            "takes a few seconds more. When LinkedIn refuses the page, a " +
            "slower second source answers. A company LinkedIn does not have " +
            "is a free 404 not_found.",
        docsUrl: "https://crawl4ai.com/tools/linkedin-company",
        categories: ["linkedin"],
        notes: [
            "Rows carry: name, tagline, industry, size, employees, " +
            "headquarters, website, founded, followers, about, url.",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/linkedin/company",
    request: { method: "POST", path: "/tools/linkedin-company" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1000 } }),
    },
});
