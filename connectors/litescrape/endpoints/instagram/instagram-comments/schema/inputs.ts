import { z } from "zod";

/** GET /instagram/comments query (https://litescrape.com/docs/instagram-comments, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramCommentsQuery = z.object({
    url: z.string().max(180).regex(
        /^https:\/\/(?:www\.)?instagram\.com\/(?:p|reel)\/[A-Za-z0-9_-]{1,30}\/?(?:\?(?:igsh=[A-Za-z0-9_-]+(?:={1,2}|(?:%3[Dd]){1,2})?(?:&(?:img_index=[1-9][0-9]*(?:&utm_source=ig_web_(?:copy_link|button_share_sheet))?|utm_source=ig_web_(?:copy_link|button_share_sheet)(?:&img_index=[1-9][0-9]*)?))?|img_index=[1-9][0-9]*(?:&(?:igsh=[A-Za-z0-9_-]+(?:={1,2}|(?:%3[Dd]){1,2})?(?:&utm_source=ig_web_(?:copy_link|button_share_sheet))?|utm_source=ig_web_(?:copy_link|button_share_sheet)(?:&igsh=[A-Za-z0-9_-]+(?:={1,2}|(?:%3[Dd]){1,2})?)?))?|utm_source=ig_web_(?:copy_link|button_share_sheet)(?:&(?:igsh=[A-Za-z0-9_-]+(?:={1,2}|(?:%3[Dd]){1,2})?(?:&img_index=[1-9][0-9]*)?|img_index=[1-9][0-9]*(?:&igsh=[A-Za-z0-9_-]+(?:={1,2}|(?:%3[Dd]){1,2})?)?))?))?$/,
    ).describe("Instagram post or Reel URL."),
    next_page_token: z.string().min(100).max(32768).regex(
        /^ct2_[A-Za-z0-9_-]+$/,
    ).describe("Token from the previous comments page for this post or Reel.")
        .optional(),
}).strict();
