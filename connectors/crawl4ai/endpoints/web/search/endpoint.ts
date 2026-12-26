import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

/** `POST /tools/search` - 1.1 credits live, half from the archive; `deep`
 *  adds each page it reads at its scrape price. */
export const zSearchBody = z.object({
    q: z.string().min(1).max(512).describe("The search query."),
    deep: z.boolean().describe(
        "Also read the top pages and return their text as Markdown.",
    ).optional(),
    rich: z.boolean().describe(
        "Add a direct answer, follow-up questions, related queries, an " +
            "entity card, videos and news.",
    ).optional(),
    site: z.string().min(1).describe(
        "Only results from these sites: up to 10 hosts, separated by " +
            "commas. A path keeps only pages under it.",
    ).optional(),
    exclude_site: z.string().min(1).describe(
        "Leave out results from these sites: up to 10 hosts, separated by " +
            "commas.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Crawl4AI Search",
        summary: "Search the web, with the text of the top pages when you ask.",
        description:
            "Search the web and get ranked results with titles, URLs " +
            "and snippets. Ask for deep results and the top pages come back " +
            "as clean Markdown in the same call; ask for rich results to " +
            "add a direct answer, related queries, videos and news.",
        docsUrl: "https://crawl4ai.com/tools/search",
        categories: ["web-search"],
        notes: ["For Google's own page with true ranks, use /web/serp."],
    },
    endpoint: "/web/search",
    request: { method: "POST", path: "/tools/search" },
    input: { schema: { body: zSearchBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        /** deep reads at most the 10 results, 0.1 credit a plain page */
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 * (data.input.body.deep === true ? 2.1 : 1.1),
                ),
            },
        }),
    },
});
