import TelegramBot, { InlineKeyboardMarkup } from "node-telegram-bot-api";
import { ScreenId, screenRouteCb } from "./home.dashboard";
import { buildKeyboard, actionButton } from "./ui.helpers";
import { getRoiLeaderboard, getVolumeLeaderboard, getReferralLeaderboard, getLeaderboardUserCount } from "../services/leaderboard.service";

const editOrSend = async (
  bot: TelegramBot,
  chatId: number,
  messageId: number,
  text: string,
  keyboard: InlineKeyboardMarkup
) => {
  try {
    await bot.editMessageText(text, {
      chat_id: chatId,
      message_id: messageId,
      parse_mode: "Markdown",
      reply_markup: keyboard,
      disable_web_page_preview: true,
    });
  } catch (e) {
    // If message can't be edited (too old / not modified), send a new one.
    await bot.sendMessage(chatId, text, {
      parse_mode: "Markdown",
      reply_markup: keyboard,
      disable_web_page_preview: true,
    });
  }
};

import { isAdmin } from "../config/admin";

type LbView = "VOLUME" | "ROI" | "REFERRAL";

const formatUsd = (n: number) => {
  if (!Number.isFinite(n)) return "—";
  return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
};

const formatPct = (n: number) => {
  if (!Number.isFinite(n)) return "—";
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(2)}%`;
};

const getEmoji = (roi: number) => (roi >= 0 ? "🟢" : "🔴");

export const renderLeaderboardScreen = async (
  bot: TelegramBot,
  chatId: number,
  messageId: number,
  fromId: number | undefined,
  view: LbView = "VOLUME",
  page: number = 0
) => {
  if (!isAdmin(fromId)) {
    const text = ["⛔ *Admin only*", "", "This leaderboard is restricted."].join("\n");
    const rows = [[actionButton("🔙 Back", screenRouteCb("HOME_DASHBOARD"))]];
    await editOrSend(bot, chatId, messageId, text, buildKeyboard(rows));
    return;
  }

  const pageSize = 5;
  const totalUsers = await getLeaderboardUserCount();
  const maxRows = 500; // show up to top 500
  const cappedUsers = Math.min(totalUsers, maxRows);
  const totalPages = Math.max(1, Math.ceil(cappedUsers / pageSize));
  const safePage = Math.min(Math.max(0, page), totalPages - 1);

  const slice =
    view === "ROI"
      ? await getRoiLeaderboard(safePage, pageSize)
      : view === "REFERRAL"
      ? await getReferralLeaderboard(safePage, pageSize)
      : await getVolumeLeaderboard(safePage, pageSize);

  const title =
    view === "VOLUME" ? "💰 *Leaderboard — Volume*" : view === "ROI" ? "📈 *Leaderboard — ROI*" : "👥 *Leaderboard — Referrals*";

  const lines: string[] = [title, "", `_Top ${cappedUsers} • Page ${safePage + 1}/${totalPages}_`, ""];

  if (slice.length === 0) {
    lines.push("No data yet.");
  } else {
    const startRank = safePage * pageSize + 1;
    slice.forEach((r, idx) => {
      const rank = startRank + idx;
      const uname = (r.username || "").startsWith("@") ? r.username : `@${r.username || "user"}`;
      const referrals = Number.isFinite(Number((r as any).referralCount)) ? Number((r as any).referralCount) : 0;
      lines.push(
        `${rank}. ${uname} — ${getEmoji(r.roiPct)} *${formatPct(r.roiPct)}* | 🧾 ${r.totalTrades} | 💰 $${formatUsd(r.totalVolumeUsd)} | 👥 ${referrals}`
      );
    });
  }

  const rows = [
    [actionButton("📈 ROI", screenRouteCb("LEADERBOARD", "OPEN", { view: "ROI", page: 0 })), actionButton("👥 Referral", screenRouteCb("LEADERBOARD", "OPEN", { view: "REFERRAL", page: 0 })), actionButton("💰 Volume", screenRouteCb("LEADERBOARD", "OPEN", { view: "VOLUME", page: 0 }))],
    [actionButton("⬅️ Prev", screenRouteCb("LEADERBOARD", "OPEN", { view, page: Math.max(0, safePage - 1) })), actionButton("➡️ Next", screenRouteCb("LEADERBOARD", "OPEN", { view, page: Math.min(totalPages - 1, safePage + 1) }))],
    [actionButton("🔙 Back", screenRouteCb("HOME_DASHBOARD")), actionButton("🔄 Refresh", screenRouteCb("LEADERBOARD", "OPEN", { view, page: safePage }))],
  ];

  await editOrSend(bot, chatId, messageId, lines.join("\n"), buildKeyboard(rows));
};

export const handleLeaderboardCallbacks = async (
  bot: TelegramBot,
  callbackMessage: TelegramBot.Message,
  data: { screen_id: ScreenId; action?: string; [k: string]: any }
) => {
  const chatId = callbackMessage.chat.id;
  const messageId = callbackMessage.message_id;

  const fromId = data.__from_id as number | undefined;
  const view = (data.view as LbView | undefined) || "VOLUME";
  const page = Number.isFinite(Number(data.page)) ? Number(data.page) : 0;

  await renderLeaderboardScreen(bot, chatId, messageId, fromId, view, page);
};
