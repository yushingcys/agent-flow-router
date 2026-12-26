import { defineEndpoint } from "@shared/core";
import {
    creditModel,
    estimateAgent,
    withoutConnectors,
    zSharingBinding,
} from "../../schema/common.ts";
import { zAgentGenerationBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Gamma Agent Generation",
        summary:
            "Turn a brief into a finished presentation, document, social post or web page.",
        description: "Give the Gamma 5 agent a prompt, with notes, markdown " +
            "or source links, and it plans, writes, researches and designs " +
            "the result. Returns gamma.gammaUrl, a summary, and exportUrl " +
            "for a PPTX, PDF or PNG when you set exportAs. Billed by the " +
            "work the agent does.",
        docsUrl:
            "https://developers.gamma.app/agent-gamma-5/create-agent-generation",
        categories: ["presentations"],
        notes: [
            "Gamma publishes no price ahead of the run, so there is no " +
            "hold: the bill is the credits it reports. The same prompt can " +
            "cost a different amount each time.",
            "A finished run can still lack exportUrl: check warnings for " +
            "export_failed.",
            "For a site with several pages, use the multi-page endpoint.",
        ],
    },
    request: { method: "POST", path: "/v1.0/agent/generations" },
    input: {
        schema: {
            body: zAgentGenerationBody.extend({
                sharingOptions: zSharingBinding,
            }),
        },
        toRequest: withoutConnectors,
    },
    usage: { model: creditModel, estimate: estimateAgent },
});
