import { defineEndpoint } from "@shared/core";

/** `POST /v1/projects/-/platforms/telegram/bots` */
export default defineEndpoint({
    meta: {
        displayName: "Connect Telegram Bot",
        summary: "Start connecting a Telegram bot for your agent; a person " +
            "finishes it from the returned link.",
        description:
            "Start setting up a Telegram bot. The answer is an operation " +
            "whose `detail.setupUrl` a person opens in Telegram to name the " +
            "bot; it is connected when the operation reads succeeded. A " +
            "workspace has one bot.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/telegram/connect-telegram-bot",
        categories: ["agentic-messaging"],
        notes: [
            "Follow it with /operations/get, using `operationId`.",
            "409 means a bot is already connected, or a setup is " +
            "unfinished: the answer names it.",
            "People must message the bot first: a Telegram bot cannot start " +
            "a chat.",
        ],
    },
    endpoint: "/telegram/connect",
    request: { method: "POST", path: "/v1/projects/-/platforms/telegram/bots" },
    resources: { reads: [{ id: "photon/project" }] },
});
