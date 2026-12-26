import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /episodes/search/by/enclosure-url */
export default defineEndpoint({
    meta: {
        displayName: "Find Episodes by Audio URL",
        summary: "Find episodes by audio file url, one or up to 50.",
        description:
            "Resolve audio links to episodes, biggest show first. Fuzzy " +
            "matching unwraps tracking redirects such as Podtrac. A podcast " +
            "feed url returns that show's newest episode.",
        categories: ["podcasts"],
        notes: ["Send enclosure_url or enclosure_urls."],
    },
    request: { method: "GET", path: "/episodes/search/by/enclosure-url" },
    input: { schema: { queryParams: zQueryParams } },
});
