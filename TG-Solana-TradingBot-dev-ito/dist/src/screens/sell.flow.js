"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleSellPercentInput = exports.handleSellCallbacks = exports.renderSellConfirm = exports.renderSellTokenOverview = exports.renderSellSelectToken = void 0;
const home_dashboard_1 = require("./home.dashboard");
const ui_helpers_1 = require("./ui.helpers");
const ui_state_service_1 = require("../services/ui.state.service");
const user_service_1 = require("../services/user.service");
const token_metadata_1 = require("../services/token.metadata");
const user_trade_setting_service_1 = require("../services/user.trade.setting.service");
const msglog_service_1 = require("../services/msglog.service");
const config_1 = require("../config");
const web3_js_1 = require("@solana/web3.js");
const utils_1 = require("../utils");
const position_service_1 = require("../services/position.service");
const trade_screen_1 = require("./trade.screen");
const SELL_PERCENT_PRESETS = [25, 50, 75, 100];
const SLIPPAGE_PRESETS = [10, 15, 20, 25, 35];
const pnlEmoji = (pnlUsd) => {
    if (!Number.isFinite(pnlUsd))
        return "⚪";
    if (pnlUsd > 0)
        return "🟢";
    if (pnlUsd < 0)
        return "🔴";
    return "⚪";
};
const safePct = (n) => Math.max(1, Math.min(100, Math.floor(n)));
const renderSellSelectTokenKeyboard = (tokens) => {
    const rows = [];
    for (const t of tokens.slice(0, 25)) {
        rows.push([(0, ui_helpers_1.actionButton)(`🪙 ${t.symbol} | ${t.amount.toFixed(4)}`, (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "OPEN", { mint: t.mint }))]);
    }
    rows.push([(0, ui_helpers_1.actionButton)("⬅️ Back", (0, home_dashboard_1.screenRouteCb)("HOME_DASHBOARD")), (0, ui_helpers_1.actionButton)("🔄 Refresh", (0, home_dashboard_1.screenRouteCb)("SELL_SELECT_TOKEN", "REFRESH"))]);
    return (0, ui_helpers_1.buildKeyboard)(rows);
};
const renderSellSelectToken = async (bot, chatId, messageId, username) => {
    const user = await user_service_1.UserService.findOne({ username });
    const wallet = user?.wallet_address ?? "";
    if (!wallet) {
        await bot.editMessageText("👛 *No wallet selected.*\n\nGo to *Wallets* and select a wallet first.", {
            chat_id: chatId,
            message_id: messageId,
            parse_mode: "Markdown",
            reply_markup: (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("⬅️ Back", (0, home_dashboard_1.screenRouteCb)("HOME_DASHBOARD"))]]),
        });
        return;
    }
    const accounts = await token_metadata_1.TokenService.getTokenAccounts(wallet);
    const tokens = accounts
        .filter((a) => a.symbol && a.symbol !== "SOL" && Number(a.amount) > 0.000005)
        .map((a) => ({ mint: a.mint, symbol: a.symbol, amount: Number(a.amount) }))
        .sort((a, b) => b.amount - a.amount);
    const textLines = ["*🔴 Sell*", "", "Select a token to sell:"];
    const keyboard = renderSellSelectTokenKeyboard(tokens);
    await ui_state_service_1.UiStateService.set(username, {
        screen_id: "SELL_SELECT_TOKEN",
        chat_id: chatId,
        message_id: messageId,
        context: {},
    });
    await bot.editMessageText(textLines.join("\n"), {
        chat_id: chatId,
        message_id: messageId,
        parse_mode: "Markdown",
        reply_markup: keyboard,
        disable_web_page_preview: true,
    });
};
exports.renderSellSelectToken = renderSellSelectToken;
const renderSellTokenOverviewKeyboard = async (username, mint, selectedPercent) => {
    const slippage = await user_trade_setting_service_1.UserTradeSettingService.getSlippage(username);
    const st = await ui_state_service_1.UiStateService.get(username);
    const shield = Boolean(st?.context?.shield);
    const percent = selectedPercent ?? (Number(st?.context?.selectedPercent) || 50);
    const rows = [];
    rows.push([
        (0, ui_helpers_1.actionButton)("25%", (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "SET_PERCENT", { mint, percent: 25 })),
        (0, ui_helpers_1.actionButton)("50%", (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "SET_PERCENT", { mint, percent: 50 })),
        (0, ui_helpers_1.actionButton)("75%", (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "SET_PERCENT", { mint, percent: 75 })),
        (0, ui_helpers_1.actionButton)("100%", (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "SET_PERCENT", { mint, percent: 100 })),
    ]);
    rows.push([(0, ui_helpers_1.actionButton)("✏️ Custom %", (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "CUSTOM_PERCENT", { mint }))]);
    rows.push([(0, ui_helpers_1.actionButton)(`⚙ Slippage: ${slippage.slippage}%`, (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "TOGGLE_SLIPPAGE", { mint })), (0, ui_helpers_1.actionButton)(`${shield ? "🛡 Shield: ON" : "🛡 Shield: OFF"}`, (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "TOGGLE_SHIELD", { mint }))]);
    rows.push([(0, ui_helpers_1.actionButton)(`🔴 Sell Now (${percent}%)`, (0, home_dashboard_1.screenRouteCb)("SELL_CONFIRM", "OPEN", { mint }))]);
    rows.push([(0, ui_helpers_1.actionButton)("⬅️ Back", (0, home_dashboard_1.screenRouteCb)("SELL_SELECT_TOKEN")), (0, ui_helpers_1.actionButton)("🔄 Refresh", (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "REFRESH", { mint }))]);
    return (0, ui_helpers_1.buildKeyboard)(rows);
};
const renderSellTokenOverview = async (bot, chatId, messageId, username, mint) => {
    const user = await user_service_1.UserService.findOne({ username });
    const wallet = user?.wallet_address ?? "";
    // fetch balances + prices
    const overview = await token_metadata_1.TokenService.getTokenOverview(mint);
    const symbol = overview.symbol ?? overview.name ?? "TOKEN";
    const price = Number(overview.price ?? 0);
    let tokenBal = 0;
    try {
        tokenBal = await token_metadata_1.TokenService.getSPLBalance(mint, wallet, false, false);
    }
    catch {
        tokenBal = 0;
    }
    const usdValue = tokenBal * price;
    // best-effort PnL using position record (initial sol_amount)
    let pnlUsd = null;
    let roiPct = null;
    try {
        const pos = await position_service_1.PositionService.findLastOne({ wallet_address: wallet, mint });
        if (pos && Number(pos.sol_amount) > 0) {
            const solPrice = await token_metadata_1.TokenService.getSOLPrice();
            const initialUsd = Number(pos.sol_amount) * Number(solPrice);
            pnlUsd = usdValue - initialUsd;
            roiPct = initialUsd > 0 ? (pnlUsd / initialUsd) * 100 : null;
        }
    }
    catch {
        pnlUsd = null;
        roiPct = null;
    }
    // store msglog for sellHandler (mint + balances)
    let solBal = 0;
    try {
        if (wallet) {
            const lamports = await config_1.connection.getBalance(new web3_js_1.PublicKey(wallet));
            solBal = (0, utils_1.fromWeiToValue)(lamports, 9);
        }
    }
    catch {
        solBal = 0;
    }
    await msglog_service_1.MsgLogService.upsertByUsernameMsgId(username, messageId, {
        mint,
        wallet_address: wallet,
        chat_id: chatId,
        spl_amount: tokenBal,
        sol_amount: solBal,
    });
    const st = await ui_state_service_1.UiStateService.get(username);
    const selectedPercent = Number(st?.context?.selectedPercent) || 50;
    await ui_state_service_1.UiStateService.set(username, {
        screen_id: "SELL_TOKEN_OVERVIEW",
        chat_id: chatId,
        message_id: messageId,
        context: { ...(st?.context || {}), mint, selectedPercent },
    });
    const emoji = pnlUsd === null ? "⚪" : pnlEmoji(pnlUsd);
    const pnlText = pnlUsd === null ? "—" : `${emoji} $${(0, utils_1.formatPrice)(pnlUsd)}`;
    const roiText = roiPct === null ? "—" : `${roiPct.toFixed(2)}%`;
    const text = [
        "*🔴 Sell*",
        "",
        `🪙 Token: *${symbol}*`,
        `📦 Balance: *${tokenBal.toFixed(6)}*`,
        `💰 Value: *$${(0, utils_1.formatPrice)(usdValue)}*`,
        `📈 PnL: *${pnlText}* (*${roiText}*)`,
    ].join("\n");
    const keyboard = await renderSellTokenOverviewKeyboard(username, mint, selectedPercent);
    await bot.editMessageText(text, {
        chat_id: chatId,
        message_id: messageId,
        parse_mode: "Markdown",
        reply_markup: keyboard,
        disable_web_page_preview: true,
    });
};
exports.renderSellTokenOverview = renderSellTokenOverview;
const renderSellConfirm = async (bot, chatId, messageId, username, mint) => {
    const st = await ui_state_service_1.UiStateService.get(username);
    const percent = Number(st?.context?.selectedPercent) || 50;
    await bot.editMessageText(`*Confirm sell?*\n\nSelling *${percent}%*`, {
        chat_id: chatId,
        message_id: messageId,
        parse_mode: "Markdown",
        reply_markup: (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("✅ Confirm", (0, home_dashboard_1.screenRouteCb)("SELL_CONFIRM", "CONFIRM", { mint })), (0, ui_helpers_1.actionButton)("❌ Cancel", (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "OPEN", { mint }))]]),
    });
};
exports.renderSellConfirm = renderSellConfirm;
const handleSellCallbacks = async (bot, callbackMessage, data) => {
    const chatId = callbackMessage.chat.id;
    const messageId = callbackMessage.message_id;
    const username = callbackMessage.chat.username;
    if (!username)
        return;
    const action = data.action ?? "OPEN";
    const mint = data.mint;
    if (data.screen_id === "SELL_SELECT_TOKEN") {
        await (0, exports.renderSellSelectToken)(bot, chatId, messageId, username);
        return;
    }
    if (data.screen_id === "SELL_TOKEN_OVERVIEW") {
        if (!mint) {
            await (0, exports.renderSellSelectToken)(bot, chatId, messageId, username);
            return;
        }
        if (action === "SET_PERCENT") {
            const pct = safePct(Number(data.percent));
            const st = await ui_state_service_1.UiStateService.get(username);
            await ui_state_service_1.UiStateService.set(username, {
                screen_id: "SELL_TOKEN_OVERVIEW",
                chat_id: chatId,
                message_id: messageId,
                context: { ...(st?.context || {}), mint, selectedPercent: pct },
            });
            await (0, exports.renderSellTokenOverview)(bot, chatId, messageId, username, mint);
            return;
        }
        if (action === "CUSTOM_PERCENT") {
            const st = await ui_state_service_1.UiStateService.get(username);
            await ui_state_service_1.UiStateService.set(username, {
                screen_id: "SELL_TOKEN_OVERVIEW",
                chat_id: chatId,
                message_id: messageId,
                context: { ...(st?.context || {}), mint, awaiting_custom_percent: true },
            });
            await bot.editMessageText("*✏️ Custom Sell %*\n\nSend a number between *1* and *100* in chat.", {
                chat_id: chatId,
                message_id: messageId,
                parse_mode: "Markdown",
                reply_markup: (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("⬅️ Back", (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "OPEN", { mint })), (0, ui_helpers_1.actionButton)("🔄 Refresh", (0, home_dashboard_1.screenRouteCb)("SELL_TOKEN_OVERVIEW", "REFRESH", { mint }))]]),
            });
            return;
        }
        if (action === "TOGGLE_SLIPPAGE") {
            const cur = await user_trade_setting_service_1.UserTradeSettingService.getSlippage(username);
            const next = SLIPPAGE_PRESETS[(SLIPPAGE_PRESETS.indexOf(cur.slippage) + 1) % SLIPPAGE_PRESETS.length] || 15;
            await user_trade_setting_service_1.UserTradeSettingService.setSlippage(username, { slippage: next, slippagebps: next * 100 });
            await (0, exports.renderSellTokenOverview)(bot, chatId, messageId, username, mint);
            return;
        }
        if (action === "TOGGLE_SHIELD") {
            const st = await ui_state_service_1.UiStateService.get(username);
            const enabled = Boolean(st?.context?.shield);
            await ui_state_service_1.UiStateService.set(username, {
                screen_id: "SELL_TOKEN_OVERVIEW",
                chat_id: chatId,
                message_id: messageId,
                context: { ...(st?.context || {}), mint, shield: !enabled },
            });
            await (0, exports.renderSellTokenOverview)(bot, chatId, messageId, username, mint);
            return;
        }
        // OPEN / REFRESH
        await (0, exports.renderSellTokenOverview)(bot, chatId, messageId, username, mint);
        return;
    }
    if (data.screen_id === "SELL_CONFIRM") {
        if (!mint) {
            await (0, exports.renderSellSelectToken)(bot, chatId, messageId, username);
            return;
        }
        if (action === "CONFIRM") {
            const st = await ui_state_service_1.UiStateService.get(username);
            const percent = Number(st?.context?.selectedPercent) || 50;
            // Use existing sellHandler; msglog is keyed by messageId
            await (0, trade_screen_1.sellHandler)(bot, callbackMessage, percent, messageId);
            return;
        }
        // OPEN
        await (0, exports.renderSellConfirm)(bot, chatId, messageId, username, mint);
        return;
    }
};
exports.handleSellCallbacks = handleSellCallbacks;
const handleSellPercentInput = async (bot, msg) => {
    const username = msg.chat.username;
    if (!username)
        return false;
    const st = await ui_state_service_1.UiStateService.get(username);
    if (!st)
        return false;
    // Only handle when we're waiting for custom percent in SELL flow
    if (st.screen_id !== "SELL_TOKEN_OVERVIEW" || !st.context?.awaiting_custom_percent)
        return false;
    const chatId = st.chat_id;
    const messageId = st.message_id;
    const mint = st.context.mint;
    if (!mint)
        return false;
    const text = msg.text?.trim() ?? "";
    const num = Number(text);
    if (!Number.isFinite(num) || num <= 0 || num > 100) {
        await bot.sendMessage(msg.chat.id, "❌ Please send a number between 1 and 100.", { parse_mode: "Markdown" });
        return true;
    }
    const pct = safePct(num);
    await ui_state_service_1.UiStateService.set(username, {
        screen_id: "SELL_TOKEN_OVERVIEW",
        chat_id: chatId,
        message_id: messageId,
        context: { ...(st.context || {}), awaiting_custom_percent: false, selectedPercent: pct },
    });
    // Re-render overview with chosen percent
    await (0, exports.renderSellTokenOverview)(bot, chatId, messageId, username, mint);
    return true;
};
exports.handleSellPercentInput = handleSellPercentInput;
