import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * Photon (photon.codes) - messaging for AI agents over iMessage and
 * Telegram. Photon API `https://api.photon.codes`, version 2026-07-01 (its
 * status is `preview`: the contract can still change), OpenAPI at
 * api.photon.codes/openapi.json, read 2026-12-25.
 *
 * ONE PROJECT PER WORKSPACE. Everything in Photon - contacts, lines,
 * conversations, messages, files, the bot, the agent's name - lives in a
 * project and is addressed as `/v1/projects/{projectId}/...`, and Photon
 * resolves every id inside that project only. So each workspace gets a
 * project of its own, the owned resource photon/project, and:
 *   - no endpoint takes a `projectId` to act in: `lifecycle.start` below is
 *     the ONLY place one enters a request, and it comes from the caller's
 *     ownership window, never from input;
 *   - an id of another workspace is therefore unknown upstream, and a list
 *     can only show the caller's own data.
 * Endpoint paths are authored with `-` where the project id goes.
 *
 * AUTH: a Service Identity API key (`pho_scred_...`) of our organization
 * with permission to create and manage projects. A project API key cannot
 * create projects.
 *
 * BILLING: free. A project is on Photon's Free plan ($0, up to 25 shared
 * iMessage contacts) and Photon charges no message fees for iMessage or
 * Telegram (photon.codes/docs/beta/plans-and-billing/plans). What costs
 * money there is not exposed: SMS, voice, email, dedicated lines, numbers.
 */
export default defineProvider({
    name: "photon",
    meta: {
        displayName: "Photon",
        summary: "Let your agent chat with people on iMessage and Telegram.",
        description: "Give an AI agent a number people can text on iMessage " +
            "and a Telegram bot, then read and answer their messages: text, " +
            "reactions, files, voice notes, read receipts and typing dots. " +
            "People always write first. Each workspace has its own private " +
            "contacts, conversations and files. Free, up to 25 iMessage " +
            "contacts.",
        homepageUrl: "https://photon.codes",
        docsUrl: "https://photon.codes/docs/beta/index.md",
        categories: ["agentic-messaging"],
        notes: [
            "Call /project/provision once before anything else: it sets up " +
            "this workspace's messaging, and answers the existing one when " +
            "it is already set up.",
            "The agent cannot write first: a person must text it on " +
            "iMessage, or message its Telegram bot, before it can send.",
            "Photon's API is in preview and can still change.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: {
        baseUrl: "https://api.photon.codes",
        headers: { "Photon-Version": "2026-07-01" },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
    lifecycle: {
        start: async ({ data, utils }) => {
            const rows = await utils.resources.owned({
                resource: "photon/project",
            });
            if (rows.length === 0) {
                return {
                    kind: "COMPLETED",
                    httpStatus: 409,
                    output: {
                        code: "PROJECT_NOT_SET_UP",
                        title: "Messaging is not set up for this workspace: " +
                            "call /project/provision first",
                    },
                };
            }
            // Two at once can only come from a racing first setup. Ids sort
            // by creation time, so every call agrees on the older one.
            const project = rows.map((row) => row.externalId).sort()[0];
            const res = await utils.request({
                url: data.request.url.replace(
                    "/v1/projects/-/",
                    "/v1/projects/" + encodeURIComponent(project) + "/",
                ),
                ...(data.request.method === "POST"
                    ? { headers: { "Idempotency-Key": data.run.runId } }
                    : {}),
            });
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
    output: {
        /** Our organization's plumbing, on every record. */
        fromResponse: ({ data, utils }) =>
            utils.json.omit(data.output, [
                "projectId",
                "organizationId",
                "managedBy",
            ]),
        /** RFC 9457 problem: `{type, code, title, status, detail?}`. */
        fromError: ({ data, utils }) => {
            const $ = utils.json;
            const detail = $.optionalGet(data.output, "$.detail");
            const title = $.optionalGet(data.output, "$.title");
            const code = $.optionalGet(data.output, "$.code");
            return {
                message: typeof detail === "string" && detail !== ""
                    ? detail
                    : typeof title === "string" && title !== ""
                    ? title
                    : "Photon API error",
                ...(typeof code === "string" ? { code } : {}),
                raw: $.omit(data.output, ["projectId", "organizationId"]),
            };
        },
    },
});
