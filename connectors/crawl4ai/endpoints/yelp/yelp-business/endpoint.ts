// Mirrors https://api.crawl4ai.com/tools/yelp-business, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    business: z.string().min(1).describe(
        "`business` is the business's Yelp URL or its alias (the part " +
            "after /biz/).",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Yelp Business",
        summary:
            "Read one Yelp business: rating, category, address, phone and hours.",
        description:
            "One business on Yelp as one row: name, rating and review " +
            "count, price range, categories, phone, website, address, " +
            "neighborhoods and map point, whether it has closed for good, " +
            "its description and photos. `business` is the business's Yelp " +
            "URL or its alias (the part after /biz/). Usually about 5 s, " +
            "from Yelp's own data; when that fails, and for an account with " +
            "zero data retention, the page is read (about 25 s), and a call " +
            "that waits for the answer often ends with try_again before 20 " +
            "s: call again or use a job.",
        docsUrl: "https://crawl4ai.com/tools/yelp-business",
        categories: ["maps"],
        notes: [
            "Rows carry: business_id, alias, url, name, rating, " +
            "review_count, price_range, categories, phone, website, " +
            "address, neighborhoods, latitude, longitude, is_closed, " +
            "description, photos.",
        ],
    },
    endpoint: "/yelp/business",
    request: { method: "POST", path: "/tools/yelp-business" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 2090 } }),
    },
});
