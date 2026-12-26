import { defineEndpoint } from "@shared/core";
import {
    creditModel,
    estimateAgent,
    withoutConnectors,
    zSharingBinding,
} from "../../schema/common.ts";
import { zAgentMultiPageBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Gamma Agent Multi-Page Generation",
        summary:
            "Build a website or a gamma of up to five pages from one prompt per page.",
        description: "Give the Gamma 5 agent a prompt for each page and get " +
            "one gamma with matching design across them, such as a small " +
            "website with a landing, pricing and contact page. publish puts " +
            "a site online. Returns gamma.gammaUrl, pages, siteUrl when " +
            "published, and one export file per page when you set exportAs. " +
            "Billed by the work the agent does.",
        docsUrl:
            "https://developers.gamma.app/agent-gamma-5/create-agent-multi-page-generation",
        categories: ["presentations"],
        notes: [
            "Gamma publishes no price ahead of the run, so there is no " +
            "hold: the bill is the credits it reports.",
            "A finished run can still lack exportUrl or siteUrl: check " +
            "warnings for export_failed and publish_failed.",
        ],
    },
    request: { method: "POST", path: "/v1.0/agent/generations/multi-page" },
    input: {
        schema: {
            body: zAgentMultiPageBody.extend({
                sharingOptions: zSharingBinding,
            }),
        },
        toRequest: withoutConnectors,
    },
    usage: { model: creditModel, estimate: estimateAgent },
});
