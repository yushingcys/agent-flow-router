// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Encrypt or Decrypt TikTok APP login request body",
        summary: "Encrypt or Decrypt TikTok APP login request body",
        description:
            "### Purpose:\n- Encrypt/decrypt the TikTok APP login request body, used for encrypting and decrypting the request body of the login interface.\n### Parameters:\n- username: Username, can be ciphertext or plaintext.\n- password: Password, can be ciphertext or plaintext.\n- mode: Mode\n    - `encrypt`: Encrypt\n    - `decrypt`: Decrypt\n### Return:\n- Encrypted/decrypted request body",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/encrypt_decrypt_login_request_api_v1_tiktok_app_v3_encrypt_decrypt_login_request_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/app/v3/encrypt_decrypt_login_request",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
