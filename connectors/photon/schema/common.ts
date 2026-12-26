import { z } from "zod";

/** Input mirrors shared across endpoints (OpenAPI 2026-07-01, read
 *  2026-12-25). Optionality only, no defaults. */

export const zPlatform = z.enum(["imessage", "telegram"]).describe(
    "imessage or telegram.",
);
export const zUserId = z.string().min(1).describe(
    "A user id (`pho_usr_...`), from a message, /users/list or " +
        "/users/create.",
);
export const zSpaceId = z.string().min(1).describe(
    "A conversation id (`pho_spc_...`), from a message's `space.id` or " +
        "/spaces/list.",
);
export const zAttachmentId = z.string().min(1).describe(
    "A file id (`pho_att_...`), from a message or /attachments/list.",
);

export const zAssignmentPath = z.object({
    assignmentId: z.string().min(1).describe(
        "The contact's id (`pho_asg_...`), from /assignments/list.",
    ),
}).strict();
export const zOperationPath = z.object({
    operationId: z.string().min(1).describe(
        "The operation's id (`pho_opr_...`), from /telegram/connect or " +
            "/operations/list.",
    ),
}).strict();
export const zResourcePath = z.object({
    resourceId: z.string().min(1).describe(
        "The resource's id (`pho_res_...`), from /platform-resources/list.",
    ),
}).strict();

const zPageToken = z.string().min(1).describe(
    "`nextPageToken` of the page before, with the same filters.",
).optional();

/** Paging of the setup lists (assignments, operations, resources). */
export const zListPaging = {
    pageSize: z.number().int().min(1).max(200).describe(
        "Items per page. Default 50.",
    ).optional(),
    pageToken: zPageToken,
};

/** Paging and order of the conversation lists. */
export const zItemPaging = {
    pageSize: z.number().int().min(1).max(100).describe(
        "Items per page. Default 50.",
    ).optional(),
    pageToken: zPageToken,
    order: z.enum(["asc", "desc"]).describe("Default desc: newest first.")
        .optional(),
    orderBy: z.enum(["created_at", "updated_at"]).describe(
        "What to sort by. Must match the time bounds when they are given.",
    ).optional(),
};

/** Created and updated bounds cannot be combined. */
export const zTimeBounds = {
    createdSince: z.string().min(1).describe(
        "Created at or after this RFC 3339 time.",
    ).optional(),
    createdBefore: z.string().min(1).describe(
        "Created before this RFC 3339 time.",
    ).optional(),
    updatedSince: z.string().min(1).describe(
        "Changed at or after this RFC 3339 time; not with created bounds.",
    ).optional(),
    updatedBefore: z.string().min(1).describe(
        "Changed before this RFC 3339 time; not with created bounds.",
    ).optional(),
};
