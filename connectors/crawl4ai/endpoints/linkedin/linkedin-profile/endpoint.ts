// Mirrors https://api.crawl4ai.com/tools/linkedin-profile, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    profile: z.string().min(1).describe(
        "The public identifier (williamhgates) or the linkedin.com/in/ URL.",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "LinkedIn Profile",
        summary: "Read the public part of one LinkedIn member profile.",
        description:
            "The public part of one LinkedIn profile as one row: name, " +
            "headline, location, country, About, current company and title, " +
            "experience, school, followers, photo and link. LinkedIn hides " +
            "the headline, titles and past jobs of most members from " +
            "visitors; those come from another source when one fits, else " +
            "empty.",
        docsUrl: "https://crawl4ai.com/tools/linkedin-profile",
        categories: ["linkedin"],
        notes: [
            "Rows carry: name, headline, location, country_code, about, " +
            "current_company, current_company_url, current_title, " +
            "experience, school, followers, photo, url, from_lead.",
        ],
    },
    endpoint: "/linkedin/profile",
    request: { method: "POST", path: "/tools/linkedin-profile" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1900 } }),
    },
});
