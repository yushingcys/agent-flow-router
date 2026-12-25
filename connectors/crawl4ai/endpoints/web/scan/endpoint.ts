import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

/** `POST /tools/scan` - 0.98 credit plus 0.1 for each page it reads
 *  (robots.txt, the home page, the sitemaps): 3 to 25 for most sites,
 *  about 4 more with `extended`. */
export const zScanBody = z.object({
    domain: z.string().min(3).describe(
        "The site's host, no path, e.g. docs.crawl4ai.com.",
    ),
    max_urls: z.number().int().min(1).max(50_000).describe(
        "The most URLs returned.",
    ).optional(),
    include: z.string().min(1).describe(
        "Keep only matching URLs: a path prefix (/docs) or a glob with *.",
    ).optional(),
    include_subdomains: z.boolean().describe(
        "Also list URLs on subdomains.",
    ).optional(),
    extended: z.boolean().describe(
        "Also ask Common Crawl and the Wayback Machine: more URLs on some " +
            "sites, 20 s or more longer.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Crawl4AI Scan Site URLs",
        summary: "List every known URL of a site without crawling it.",
        description: "Give a site's name and get its URLs from its sitemaps, " +
            "its home page links and, on request, public web archives. " +
            "Answers in 1 to 3 seconds for most sites. Use it to choose " +
            "pages before a batch scrape or a crawl.",
        docsUrl: "https://crawl4ai.com/tools/scan",
        categories: ["web-scraping"],
        notes: ["Rows carry: url, sources, last_seen, depth."],
    },
    endpoint: "/web/scan",
    request: { method: "POST", path: "/tools/scan" },
    input: {
        schema: {
            body: zScanBody.extend({
                max_urls: zScanBody.shape.max_urls.unwrap().default(1_000),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        /** the call plus the most pages the docs say a scan usually reads */
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 * (data.input.body.extended === true ? 3.88 : 3.48),
                ),
            },
        }),
    },
});
