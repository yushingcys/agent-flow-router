import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

/** `POST /tools/scrape`. Priced by the effort the page needed: 0.05 from
 *  the archive, 0.1 plain, 0.8 in a browser, 3 for a hard site, times 4
 *  when `proxy: "extra"` had to serve it. */
export const zScrapeBody = z.object({
    url: z.string().regex(/^https?:\/\//).describe(
        "A public http or https URL.",
    ),
    format: z.enum(["both", "md", "html"]).describe(
        "What comes back: Markdown, HTML or both (the default).",
    ).optional(),
    engine: z.enum(["auto", "browser-light", "browser"]).describe(
        "auto (the default) picks the cheapest way that works; the others " +
            "start at a light browser or a real Chrome. Use them only when " +
            "auto misses content a browser shows.",
    ).optional(),
    proxy: z.enum(["standard", "extra"]).describe(
        "extra also tries residential addresses when a site refuses; a " +
            "page served that way costs 4 times as much. Default standard.",
    ).optional(),
    country: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Two-letter country the page is fetched from.",
    ).optional(),
    parse: z.array(z.enum(["links", "media", "metadata", "tables"])).describe(
        "Also return these parts of the page as data.",
    ).optional(),
    max_chars: z.number().int().min(1).describe(
        "The most characters of Markdown and of HTML returned, each. The " +
            "price does not change.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds. A page that needs a browser wants " +
            "20 or more.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Crawl4AI Scrape",
        summary: "Turn any public page into clean Markdown or HTML.",
        description: "Give a URL and get the page as clean Markdown, HTML or " +
            "both, with its links, tables, media and metadata on request. " +
            "The cheapest way that works is picked for each site, and a " +
            "real browser is used only when the page needs one. Usually " +
            "$0.0001 a page, up to $0.003 for a hard site.",
        docsUrl: "https://crawl4ai.com/tools/scrape",
        categories: ["web-scraping", "web-extraction"],
        notes: [
            "Most pages take 1 to 2 s; one that needs a browser 10 to 60 s.",
            "Google search pages are refused: use /web/serp.",
            "A site's own server error comes back as a free 200 with `ok: " +
            "false` and the site's status in `origin_status`.",
        ],
    },
    endpoint: "/web/scrape",
    request: { method: "POST", path: "/tools/scrape" },
    input: { schema: { body: zScrapeBody } },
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
                    1000 * ((data.input.body.engine === undefined ||
                            data.input.body.engine === "auto"
                        ? 0.1
                        : 0.8) *
                        (data.input.body.proxy === "extra" ? 4 : 1)),
                ),
            },
        }),
    },
});
