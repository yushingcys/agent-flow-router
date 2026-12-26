import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zThemesQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Gamma Themes",
        summary: "List Gamma's built-in themes with their ids and moods.",
        description: "Find a themeId for a generation. Each theme comes with " +
            "keywords for its colors and tone. Free.",
        docsUrl: "https://developers.gamma.app/workspace/list-themes",
        categories: ["presentations"],
    },
    request: { method: "GET", path: "/v1.0/themes" },
    input: {
        schema: { queryParams: zThemesQuery },
        // custom themes belong to the shared workspace, not to the caller
        toRequest: ({ data }) => ({
            ...data.input,
            queryParams: { ...data.input.queryParams, type: "standard" },
        }),
    },
    lifecycle: {
        // synchronous: the plain relay, not the provider's job submit
        start: async ({ utils }) => {
            const res = await utils.request();
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
