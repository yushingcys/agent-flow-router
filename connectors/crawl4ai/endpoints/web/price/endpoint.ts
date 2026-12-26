import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

/** `POST /tools/price` - 6 credits a site and country with a price, 1.2
 *  when it shows none, free when blocked, half within 24 hours. */
export const zPriceBody = z.object({
    sites: z.array(z.string().min(3)).min(1).max(20).describe(
        "Domains (hubspot.com) or pricing page URLs, up to 20.",
    ),
    country: z.array(z.string().regex(/^[A-Za-z]{2}$/)).min(1).max(5).describe(
        "Read the prices a visitor in each of these countries sees. Sites " +
            "times countries is at most 20.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Crawl4AI Pricing Pages",
        summary: "Read every plan and price on a company's pricing page.",
        description:
            "Give websites and get their pricing side by side: every " +
            "plan, billing period, add-on, trial and discount the page " +
            "shows, with the page text each price came from. Read it as a " +
            "visitor from up to five countries. $0.006 per site and " +
            "country with a price.",
        docsUrl: "https://crawl4ai.com/tools/price",
        categories: ["web-extraction"],
        notes: [
            "Most calls take 10 to 60 seconds.",
            "Each row's `status` is ok, no_price, not_found, blocked or " +
            "timeout.",
        ],
    },
    endpoint: "/web/price",
    request: { method: "POST", path: "/tools/price" },
    input: { schema: { body: zPriceBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 * (6 * data.input.body.sites.length *
                        (data.input.body.country?.length ?? 1)),
                ),
            },
        }),
    },
});
