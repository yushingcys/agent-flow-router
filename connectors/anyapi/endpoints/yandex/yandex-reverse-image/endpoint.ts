// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Yandex Reverse Image Search",
        summary:
            "Reverse image search on Yandex: send an image URL and get the web pages that contain the image (page title, URL, domain, description, full-size image and its size), visually similar images, other s...",
        description:
            "Reverse image search on Yandex: send an image URL and get the web pages that contain the image (page title, URL, domain, description, full-size image and its size), visually similar images, other sizes of the same image, and the Yandex results page.",
        docsUrl: "https://getanyapi.com/api/yandex/reverse-image",
        categories: ["image-search"],
    },
    endpoint: "/yandex.reverse_image",
    request: { method: "POST", path: "/v1/run/yandex.reverse_image" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0014 },
            label: "request",
        },
    },
});
