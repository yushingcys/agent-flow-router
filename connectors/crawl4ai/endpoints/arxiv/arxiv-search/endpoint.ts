// Mirrors https://api.crawl4ai.com/tools/arxiv-search, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    category: z.string().describe(
        "`category` narrows to one arXiv category such as cs.LG",
    ).optional(),
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "The most papers in one answer, 1 to 100, in arXiv's order; the " +
            "answer's next_cursor gets the next ones. Default 20.",
    ).optional(),
    query: z.string().min(1).describe(
        "Words to find papers by, as you would type them in arXiv's search.",
    ).optional(),
    sort: z.string().describe(
        "`sort` is relevance or date. Default relevance.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "arXiv Papers",
        summary: "Search arXiv for papers by words, category and date.",
        description:
            "Papers on arXiv that match a query, from the arXiv API: title, " +
            "authors, the whole abstract, the paper's page, the PDF, " +
            "submission time and primary category. A paper holds every word " +
            'of the query ("a phrase" = one word; the, how… skipped), or ' +
            "with 3-5 words and relevance sort every word but one; if none " +
            "does, any word (3 units). AND, OR, ANDNOT go as written. " +
            "`sort` is relevance or date; `category` narrows to one arXiv " +
            "category such as cs.LG; `limit` up to 100. arXiv allows one " +
            "request every 3 seconds, so calls are paced: in a burst of " +
            "calls some answer try_again (free).",
        docsUrl: "https://crawl4ai.com/tools/arxiv-search",
        categories: ["academic-search"],
        notes: [
            "Rows carry: title, authors, abstract, url, pdf, published, category.",
            "Give `query`, or `cursor` alone for the next page (the " +
            "answer's `next_cursor`).",
            "Cost in credits ($0.001 each): 1 credit a run; 1.5 credits " +
            "when no paper holds the words and the run searches again for " +
            "any word.",
        ],
    },
    endpoint: "/arxiv/search",
    request: { method: "POST", path: "/tools/arxiv-search" },
    input: { schema: { body: zBody }, toRequest: cursorAlone },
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
