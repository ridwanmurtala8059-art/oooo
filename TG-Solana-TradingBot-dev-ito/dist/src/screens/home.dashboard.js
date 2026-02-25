"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.screenRouterHandler = exports.renderPlaceholderScreen = exports.renderHomeDashboard = exports.homeDashboardKeyboard = exports.getHomeDashboardText = exports.screenRouteCb = exports.SCREEN_ROUTE_COMMAND = void 0;
const ui_helpers_1 = require("./ui.helpers");
const web3_js_1 = require("@solana/web3.js");
const user_service_1 = require("../services/user.service");
const config_1 = require("../config");
const utils_1 = require("../utils");
const position_pnl_service_1 = require("../services/position.pnl.service");
exports.SCREEN_ROUTE_COMMAND = "screen_route";
const screenRouteCb = (screen_id, action = "OPEN", extra = {}) => {
    const obj = { command: exports.SCREEN_ROUTE_COMMAND, screen_id, action, ...extra };
    const s = JSON.stringify(obj);
    // If small enough, return JSON (backwards compatibility)
    try {
        if (Buffer.byteLength(s, "utf8") <= 64)
            return s;
    }
    catch (e) { }
    // Compact representation: scr:SCREEN_ID:ACTION:key=val:key2=val2
    const parts = ["scr", String(screen_id), String(action)];
    Object.keys(extra || {}).forEach((k) => {
        const v = extra[k];
        parts.push(`${k}=${String(v)}`);
    });
    return parts.join(":");
};
exports.screenRouteCb = screenRouteCb;
const shortAddr = (addr, left = 4, right = 4) => {
    if (!addr)
        return "—";
    if (addr.length <= left + right + 3)
        return addr;
    return `${addr.slice(0, left)}...${addr.slice(-right)}`;
};
const formatUsd = (n) => {
    if (!Number.isFinite(n))
        return "—";
    return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
};
const getSolUsd = async () => {
    // Keep lightweight; other parts of the app already fetch SOL price in cron.
    // If that service is available, wire it in later. For now return 0.
    return 0;
};
const getHomeDashboardText = async (chatId) => {
    const user = await user_service_1.UserService.findOne({ chat_id: String(chatId) });
    const wallet = user?.wallet_address ?? "";
    const username = user?.username ?? "";
    let sol = 0;
    try {
        if (wallet) {
            const lamports = await config_1.connection.getBalance(new web3_js_1.PublicKey(wallet));
            sol = (0, utils_1.fromWeiToValue)(lamports, 9); // Solana uses 9 decimals
        }
    }
    catch (e) {
        // ignore
    }
    const solUsd = await getSolUsd();
    const usd = solUsd > 0 ? sol * solUsd : 0;
    let summary = null;
    try {
        if (username) {
            summary = await position_pnl_service_1.PositionPnlService.getPortfolioSummary(username);
        }
    }
    catch (e) {
        // ignore
    }
    const lines = [
        "🪙 *Coin Hunter Trading Bot* — Solana",
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
        "",
        `👛 Wallet: \`${shortAddr(wallet)}\`  _(copy: 📋)_`,
        `💰 Balance: *${sol.toFixed(4)} SOL*${solUsd > 0 ? ` (~$${formatUsd(usd)})` : ""}`,
    ];
    if (summary) {
        lines.push(`📊 PnL: *${summary.total_pnl_usd >= 0 ? '✅' : '❌'} $${formatUsd(summary.total_pnl_usd)}*`);
        lines.push(`   Realized: $${formatUsd(summary.realized_usd)} | Unrealized: $${formatUsd(summary.unrealized_usd)}`);
    }
    lines.push("");
    lines.push("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    lines.push("");
    lines.push("*💹 Trading*");
    lines.push("*🔧 Tools*");
    lines.push("*⚙️ Account*");
    return lines.join("\n");
};
exports.getHomeDashboardText = getHomeDashboardText;
const homeDashboardKeyboard = () => {
    return (0, ui_helpers_1.buildKeyboard)([
        [(0, ui_helpers_1.actionButton)("📋 Copy Address", "wallet_copy")],
        [(0, ui_helpers_1.actionButton)("🟢 Buy", "scr_buy"), (0, ui_helpers_1.actionButton)("🔴 Sell", "scr_sell")],
        [(0, ui_helpers_1.actionButton)("📊 Positions", "scr_pos"), (0, ui_helpers_1.actionButton)("👀 Watchlist", "scr_watch")],
        [(0, ui_helpers_1.actionButton)("📈 Limits", "scr_limit"), (0, ui_helpers_1.actionButton)("🔄 DCA", "scr_dca")],
        [(0, ui_helpers_1.actionButton)("🤖 Copy Trade", "scr_copy"), (0, ui_helpers_1.actionButton)("🎯 Sniper", "scr_sniper")],
        [(0, ui_helpers_1.actionButton)("💸 Withdraw", "scr_withdraw"), (0, ui_helpers_1.actionButton)("👛 Wallets", "scr_wallets")],
        [(0, ui_helpers_1.actionButton)("⚙️ Settings", "scr_settings"), (0, ui_helpers_1.actionButton)("🏆 Leaderboard", "scr_leader")],
        [(0, ui_helpers_1.actionButton)("👥 Referral", "scr_referral"), (0, ui_helpers_1.actionButton)("❓ Help", "scr_help")],
        [(0, ui_helpers_1.actionButton)("🔄 Refresh", "refresh")],
    ]);
};
exports.homeDashboardKeyboard = homeDashboardKeyboard;
const renderHomeDashboard = async (bot, chatId, messageId) => {
    const text = await (0, exports.getHomeDashboardText)(chatId);
    const opts = {
        parse_mode: "Markdown",
        reply_markup: (0, exports.homeDashboardKeyboard)(),
    };
    if (messageId) {
        await bot.editMessageText(text, { chat_id: chatId, message_id: messageId, ...opts });
        return;
    }
    await bot.sendMessage(chatId, text, opts);
};
exports.renderHomeDashboard = renderHomeDashboard;
const placeholderText = (title) => {
    return [
        `*${title}*`,
        "",
        "_This screen is wired in, logic will be implemented next (bit-by-bit)._",
    ].join("\n");
};
const renderPlaceholderScreen = async (bot, chatId, messageId, title) => {
    const keyboard = (0, ui_helpers_1.buildKeyboard)([
        [(0, ui_helpers_1.actionButton)("📋 Copy Address", "wallet_copy")],
        [(0, ui_helpers_1.actionButton)("⬅️ Back", "home_dashboard"), (0, ui_helpers_1.actionButton)("🔄 Refresh", "refresh")],
    ]);
    await bot.editMessageText(placeholderText(title), {
        chat_id: chatId,
        message_id: messageId,
        parse_mode: "Markdown",
        reply_markup: keyboard,
    });
};
exports.renderPlaceholderScreen = renderPlaceholderScreen;
const screenRouterHandler = async (bot, callbackMessage, data) => {
    const chatId = callbackMessage.chat.id;
    const messageId = callbackMessage.message_id;
    const username = callbackMessage.chat.username || "";
    // Buy flow handled in dedicated module
    if (data.screen_id === "BUY_ENTER_TOKEN" ||
        data.screen_id === "BUY_TOKEN_OVERVIEW" ||
        data.screen_id === "BUY_CONFIRM") {
        const { handleBuyCallbacks } = await Promise.resolve().then(() => __importStar(require("./buy.flow")));
        await handleBuyCallbacks(bot, callbackMessage, data);
        return;
    }
    // Sell flow handled in dedicated module
    if (data.screen_id === "SELL_SELECT_TOKEN" ||
        data.screen_id === "SELL_TOKEN_OVERVIEW" ||
        data.screen_id === "SELL_CONFIRM") {
        const { handleSellCallbacks } = await Promise.resolve().then(() => __importStar(require("./sell.flow")));
        await handleSellCallbacks(bot, callbackMessage, data);
        return;
    }
    // Settings flow handled in dedicated module
    if (data.screen_id === "SETTINGS") {
        const { handleSettingsCallbacks } = await Promise.resolve().then(() => __importStar(require("./settings.flow")));
        await handleSettingsCallbacks(bot, callbackMessage, data);
        return;
    }
    // Positions flow handled in dedicated module
    if (data.screen_id === "POSITIONS" || data.screen_id === "POSITION_DETAIL") {
        const { handlePositionsCallbacks } = await Promise.resolve().then(() => __importStar(require("./positions.flow")));
        await handlePositionsCallbacks(bot, callbackMessage, data);
        return;
    }
    // Wallets flow handled in dedicated module
    if (data.screen_id === "WALLETS") {
        const { handleWalletsCallbacks } = await Promise.resolve().then(() => __importStar(require("./wallet.flow")));
        await handleWalletsCallbacks(bot, callbackMessage, data);
        return;
    }
    // Withdraw flow handled in dedicated module
    if (data.screen_id === "WITHDRAW") {
        const { handleWithdrawCallbacks } = await Promise.resolve().then(() => __importStar(require("./withdraw.flow")));
        await handleWithdrawCallbacks(bot, callbackMessage, data);
        return;
    }
    // Referral flow handled in dedicated module
    if (data.screen_id === "REFERRAL") {
        const { handleReferralCallbacks } = await Promise.resolve().then(() => __importStar(require("./referral.flow")));
        await handleReferralCallbacks(bot, callbackMessage, data);
        return;
    }
    // Leaderboard flow handled in dedicated module (admin only)
    if (data.screen_id === "LEADERBOARD") {
        const { handleLeaderboardCallbacks } = await Promise.resolve().then(() => __importStar(require("./leaderboard.flow")));
        await handleLeaderboardCallbacks(bot, callbackMessage, data);
        return;
    }
    switch (data.screen_id) {
        case "HOME_DASHBOARD":
            await (0, exports.renderHomeDashboard)(bot, chatId, messageId);
            return;
        case "POSITIONS":
            // handled above
            return;
        case "WATCHLIST":
            {
                const { renderWatchlistScreen } = await Promise.resolve().then(() => __importStar(require("./watchlist.flow")));
                await renderWatchlistScreen(bot, chatId, messageId, username);
            }
            return;
        case "BUY_ENTER_TOKEN":
            // handled above
            return;
        case "SELL_SELECT_TOKEN":
            {
                const { renderSellSelectToken } = await Promise.resolve().then(() => __importStar(require("./sell.flow")));
                await renderSellSelectToken(bot, chatId, messageId, username);
            }
            return;
        case "LIMIT_ORDERS":
            {
                const { renderLimitOrdersScreen } = await Promise.resolve().then(() => __importStar(require("./limit.orders.flow")));
                await renderLimitOrdersScreen(bot, chatId, messageId, username);
            }
            return;
        case "DCA_ORDERS":
            {
                const { renderDcaOrdersScreen } = await Promise.resolve().then(() => __importStar(require("./dca.flow")));
                await renderDcaOrdersScreen(bot, chatId, messageId, username);
            }
            return;
        case "COPY_TRADE":
            {
                const { renderCopyTradeScreen } = await Promise.resolve().then(() => __importStar(require("./copytrade.flow")));
                await renderCopyTradeScreen(bot, chatId, messageId, username);
            }
            return;
        case "SNIPER":
            {
                const comingSoonText = [
                    "🎯 *Sniper Mode*",
                    "",
                    "_🚀 This feature is coming soon!_",
                    "",
                    "Stay tuned for updates.",
                ].join("\n");
                await bot.editMessageText(comingSoonText, {
                    chat_id: chatId,
                    message_id: messageId,
                    parse_mode: "Markdown",
                    reply_markup: (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("⬅️ Back", (0, exports.screenRouteCb)("HOME_DASHBOARD"))]]),
                });
            }
            return;
        case "SETTINGS":
            {
                const { renderSettingsScreen } = await Promise.resolve().then(() => __importStar(require("./settings.flow")));
                await renderSettingsScreen(bot, chatId, messageId, username);
            }
            return;
        case "WALLETS":
            {
                const { renderWalletsScreen } = await Promise.resolve().then(() => __importStar(require("./wallet.flow")));
                await renderWalletsScreen(bot, chatId, messageId, username);
            }
            return;
        case "WITHDRAW":
            {
                const { renderWithdrawScreen } = await Promise.resolve().then(() => __importStar(require("./withdraw.flow")));
                await renderWithdrawScreen(bot, chatId, messageId, "ENTER_ADDRESS", {});
            }
            return;
        case "REFERRAL":
            {
                const { renderReferralScreen } = await Promise.resolve().then(() => __importStar(require("./referral.flow")));
                await renderReferralScreen(bot, chatId, messageId, username);
            }
            return;
        case "LEADERBOARD":
            {
                const { renderLeaderboardScreen } = await Promise.resolve().then(() => __importStar(require("./leaderboard.flow")));
                const fromId = data.__from_id;
                await renderLeaderboardScreen(bot, chatId, messageId, fromId, "VOLUME", 0);
            }
            return;
        case "HELP":
            {
                const helpText = [
                    "❓ *Help & Support*",
                    "",
                    "_🚀 This feature is coming soon!_",
                    "",
                    "For support, please contact our team.",
                ].join("\n");
                const keyboard = (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("⬅️ Back", (0, exports.screenRouteCb)("HOME_DASHBOARD"))]]);
                await bot.editMessageText(helpText, {
                    chat_id: chatId,
                    message_id: messageId,
                    parse_mode: "Markdown",
                    reply_markup: keyboard,
                });
            }
            return;
        default:
            await (0, exports.renderHomeDashboard)(bot, chatId, messageId);
            return;
    }
};
exports.screenRouterHandler = screenRouterHandler;
