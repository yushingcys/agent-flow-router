// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/xiaohongshu/web_v3/fetch_note_detail inputs. */
export const zQuery = z.object({
    note_id: z.string().describe(
        "笔记ID，与 share_text 二选一/Note ID, either this or share_text is required",
    ).optional(),
    xsec_token: z.string().describe(
        "安全令牌（可选，强烈建议传入），可以从小红书的分享链接中获取；不传时仅部分公开推荐笔记可获取/Security token (optional, strongly recommended), can be obtained from the sharing link of Xiaohongshu; without it only some publicly recommended notes can be fetched",
    ).optional(),
    share_text: z.string().describe(
        "分享链接或分享文案，支持xiaohongshu.com/rednote.com长链接、xhslink.com/xhslink.cn短链接/Share link or share text, supports xiaohongshu.com/rednote.com full links and xhslink.com/xhslink.cn short links",
    ).optional(),
});
