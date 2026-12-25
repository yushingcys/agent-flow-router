import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast} */
export default defineEndpoint({
    meta: {
        displayName: "Get Podcast",
        summary:
            "Get one podcast with its reach, ratings, contacts and recently " +
            "mentioned companies.",
        description:
            "Read a show by its pd_ id: publisher, categories, language, " +
            "posting rhythm, audience estimate, Apple and Spotify ratings, " +
            "social links, contact email, reach score and the public companies " +
            "it talked about lately.",
        categories: ["podcasts"],
        notes: [
            "A merged podcast id answers with the surviving show and an " +
            "`alias_followed` list: store the new id.",
        ],
    },
    request: { method: "GET", path: "/podcasts/{podcast}" },
    input: { schema: { pathParams: zPathParams } },
});
