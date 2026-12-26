import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zKeychainPrototypeBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Keychain Prototype",
        summary:
            "Turn a photo into a concept image of a 3D-printable keychain with a colored relief (stage one of two).",
        description: "Draw a concept image of a 3D-printable keychain with a " +
            "colored relief from a photo, so you can check the design " +
            "before paying for the 3D build. Pass the returned id to " +
            "Keychain Build as input_task_id. 6 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-keychain",
        categories: ["3d-generation"],
    },
    request: { method: "POST", path: "/creative-lab/keychain/v1/prototype" },
    input: { schema: { body: zKeychainPrototypeBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "prototype",
            consumes: { credit: "default", amount: 6 },
        },
    },
});
