import { defineEndpoint } from "@shared/core";

/**
 * `POST /v1/organizations/{organizationId}/projects` - the photon/project
 * CREATES anchor, and a get-or-create: a workspace that already has its
 * project gets it back and nothing is provisioned. Every other endpoint
 * acts inside this project (see provider.ts).
 *
 * The organization is the credential's own, read upstream.
 */
export default defineEndpoint({
    meta: {
        displayName: "Set Up Messaging",
        summary:
            "Set up this workspace's private iMessage and Telegram messaging. Call it once, first.",
        description: "Create the private space that holds this workspace's " +
            "contacts, conversations, files and Telegram bot. Every other " +
            "endpoint works inside it. Calling it again is safe and answers " +
            "the same one. Next, add a contact with /assignments/create or " +
            "a bot with /telegram/connect.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/projects/create-project",
        categories: ["agentic-messaging"],
    },
    endpoint: "/project/provision",
    request: { method: "POST", path: "/v1/organizations/-/projects" },
    resources: {
        provisions: [{
            id: "photon/project",
            seed: ({ data, utils }) =>
                utils.json.optionalGet(data.output, "$.alreadySetUp") === true
                    ? null
                    : {
                        resource: "photon/project",
                        externalId: utils.json.str(data.output, "$.project"),
                        identifier: "Messaging",
                        data: {},
                    },
        }],
        reads: [{ id: "photon/project" }],
    },
    lifecycle: {
        start: async ({ data, utils }) => {
            const rows = await utils.resources.owned({
                resource: "photon/project",
            });
            if (rows.length > 0) {
                return {
                    kind: "COMPLETED",
                    httpStatus: 200,
                    output: {
                        project: rows.map((row) => row.externalId).sort()[0],
                        alreadySetUp: true,
                    },
                };
            }
            const organization = await utils.request({
                method: "GET",
                path: "/v1/organizations/current",
            });
            if (organization.status < 200 || organization.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: organization.status,
                    output: organization.body,
                };
            }
            const res = await utils.request({
                path: "/v1/organizations/" + encodeURIComponent(
                    utils.json.str(organization.body, "$.organizationId"),
                ) + "/projects",
                headers: { "Idempotency-Key": data.run.runId },
                body: { name: "Agent workspace" },
            });
            if (res.status < 200 || res.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: {
                    project: utils.json.str(res.body, "$.projectId"),
                    alreadySetUp: false,
                },
            };
        },
    },
});
