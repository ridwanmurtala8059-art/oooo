"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleLeaderboardCallbacks = exports.renderLeaderboardScreen = void 0;
const home_dashboard_1 = require("./home.dashboard");
const ui_helpers_1 = require("./ui.helpers");
const leaderboard_service_1 = require("../services/leaderboard.service");
const editOrSend = async (bot, chatId, messageId, text, keyboard) => {
    try {
        await bot.editMessageText(text, {
            chat_id: chatId,
            message_id: messageId,
            parse_mode: "Markdown",
            reply_markup: keyboard,
            disable_web_page_preview: true,
        });
    }
    catch (e) {
        // If message can't be edited (too old / not modified), send a new one.
        await bot.sendMessage(chatId, text, {
            parse_mode: "Markdown",
            reply_markup: keyboard,
            disable_web_page_preview: true,
        });
    }
};
const admin_1 = require("../config/admin");
const formatUsd = (n) => {
    if (!Number.isFinite(n))
        return "—";
    return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
};
const formatPct = (n) => {
    if (!Number.isFinite(n))
        return "—";
    const sign = n > 0 ? "+" : "";
    return `${sign}${n.toFixed(2)}%`;
};
const getEmoji = (roi) => (roi >= 0 ? "🟢" : "🔴");
const renderLeaderboardScreen = async (bot, chatId, messageId, fromId, view = "VOLUME", page = 0) => {
    if (!(0, admin_1.isAdmin)(fromId)) {
        const text = ["⛔ *Admin only*", "", "This leaderboard is restricted."].join("\n");
        const rows = [[(0, ui_helpers_1.actionButton)("🔙 Back", (0, home_dashboard_1.screenRouteCb)("HOME_DASHBOARD"))]];
        await editOrSend(bot, chatId, messageId, text, (0, ui_helpers_1.buildKeyboard)(rows));
        return;
    }
    const pageSize = 5;
    const totalUsers = await (0, leaderboard_service_1.getLeaderboardUserCount)();
    const maxRows = 500; // show up to top 500
    const cappedUsers = Math.min(totalUsers, maxRows);
    const totalPages = Math.max(1, Math.ceil(cappedUsers / pageSize));
    const safePage = Math.min(Math.max(0, page), totalPages - 1);
    const slice = view === "ROI"
        ? await (0, leaderboard_service_1.getRoiLeaderboard)(safePage, pageSize)
        : view === "REFERRAL"
            ? await (0, leaderboard_service_1.getReferralLeaderboard)(safePage, pageSize)
            : await (0, leaderboard_service_1.getVolumeLeaderboard)(safePage, pageSize);
    const title = view === "VOLUME" ? "💰 *Leaderboard — Volume*" : view === "ROI" ? "📈 *Leaderboard — ROI*" : "👥 *Leaderboard — Referrals*";
    const lines = [title, "", `_Top ${cappedUsers} • Page ${safePage + 1}/${totalPages}_`, ""];
    if (slice.length === 0) {
        lines.push("No data yet.");
    }
    else {
        const startRank = safePage * pageSize + 1;
        slice.forEach((r, idx) => {
            const rank = startRank + idx;
            const uname = (r.username || "").startsWith("@") ? r.username : `@${r.username || "user"}`;
            const referrals = Number.isFinite(Number(r.referralCount)) ? Number(r.referralCount) : 0;
            lines.push(`${rank}. ${uname} — ${getEmoji(r.roiPct)} *${formatPct(r.roiPct)}* | 🧾 ${r.totalTrades} | 💰 $${formatUsd(r.totalVolumeUsd)} | 👥 ${referrals}`);
        });
    }
    const rows = [
        [(0, ui_helpers_1.actionButton)("📈 ROI", (0, home_dashboard_1.screenRouteCb)("LEADERBOARD", "OPEN", { view: "ROI", page: 0 })), (0, ui_helpers_1.actionButton)("👥 Referral", (0, home_dashboard_1.screenRouteCb)("LEADERBOARD", "OPEN", { view: "REFERRAL", page: 0 })), (0, ui_helpers_1.actionButton)("💰 Volume", (0, home_dashboard_1.screenRouteCb)("LEADERBOARD", "OPEN", { view: "VOLUME", page: 0 }))],
        [(0, ui_helpers_1.actionButton)("⬅️ Prev", (0, home_dashboard_1.screenRouteCb)("LEADERBOARD", "OPEN", { view, page: Math.max(0, safePage - 1) })), (0, ui_helpers_1.actionButton)("➡️ Next", (0, home_dashboard_1.screenRouteCb)("LEADERBOARD", "OPEN", { view, page: Math.min(totalPages - 1, safePage + 1) }))],
        [(0, ui_helpers_1.actionButton)("🔙 Back", (0, home_dashboard_1.screenRouteCb)("HOME_DASHBOARD")), (0, ui_helpers_1.actionButton)("🔄 Refresh", (0, home_dashboard_1.screenRouteCb)("LEADERBOARD", "OPEN", { view, page: safePage }))],
    ];
    await editOrSend(bot, chatId, messageId, lines.join("\n"), (0, ui_helpers_1.buildKeyboard)(rows));
};
exports.renderLeaderboardScreen = renderLeaderboardScreen;
const handleLeaderboardCallbacks = async (bot, callbackMessage, data) => {
    const chatId = callbackMessage.chat.id;
    const messageId = callbackMessage.message_id;
    const fromId = data.__from_id;
    const view = data.view || "VOLUME";
    const page = Number.isFinite(Number(data.page)) ? Number(data.page) : 0;
    await (0, exports.renderLeaderboardScreen)(bot, chatId, messageId, fromId, view, page);
};
exports.handleLeaderboardCallbacks = handleLeaderboardCallbacks;
