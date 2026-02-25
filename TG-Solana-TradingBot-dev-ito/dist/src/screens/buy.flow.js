"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleBuyCallbacks = exports.renderBuyConfirm = exports.handleBuyTokenInput = exports.renderBuyTokenOverview = exports.renderBuyEnterToken = void 0;
const web3_js_1 = require("@solana/web3.js");
const home_dashboard_1 = require("./home.dashboard");
const ui_helpers_1 = require("./ui.helpers");
const ui_state_service_1 = require("../services/ui.state.service");
const user_service_1 = require("../services/user.service");
const config_1 = require("../config");
const utils_1 = require("../utils");
const token_metadata_1 = require("../services/token.metadata");
const user_trade_setting_service_1 = require("../services/user.trade.setting.service");
const msglog_service_1 = require("../services/msglog.service");
const trade_screen_1 = require("./trade.screen");
const BUY_AMOUNT_PRESETS = [0.5, 1, 3, 5, 10];
const SLIPPAGE_PRESETS = [10, 15, 20, 25, 35];
const gasToModeLabel = (gas) => {
    switch (gas) {
        case user_trade_setting_service_1.GasFeeEnum.LOW:
            return "Fast";
        case user_trade_setting_service_1.GasFeeEnum.MEDIUM:
            return "Turbo";
        case user_trade_setting_service_1.GasFeeEnum.HIGH:
            return "Ultra";
        case user_trade_setting_service_1.GasFeeEnum.CUSTOM:
            return "Custom";
        default:
            return "Fast";
    }
};
const renderBuyEnterToken = async (bot, chatId, messageId, username) => {
    await ui_state_service_1.UiStateService.set(username, {
        screen_id: "BUY_ENTER_TOKEN",
        chat_id: chatId,
        message_id: messageId,
        context: { awaiting_token: true },
    });
    const text = [
        "*🟢 Buy*",
        (0, ui_helpers_1.separatorLine)(),
        "",
        "Paste token address (mint) or symbol:",
        "",
        "_Tip: paste a Solana mint like `So111...`_",
    ].join("\n");
    const keyboard = (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("⬅️ Back", (0, home_dashboard_1.screenRouteCb)("HOME_DASHBOARD")), (0, ui_helpers_1.actionButton)("🔄 Refresh", (0, home_dashboard_1.screenRouteCb)("BUY_ENTER_TOKEN", "REFRESH"))]]);
    await bot.editMessageText(text, {
        chat_id: chatId,
        message_id: messageId,
        parse_mode: "Markdown",
        reply_markup: keyboard,
    });
};
exports.renderBuyEnterToken = renderBuyEnterToken;
const buildBuyOverviewKeyboard = async (username, mint, selectedAmount) => {
    const sl = await user_trade_setting_service_1.UserTradeSettingService.getSlippage(username);
    const gas = await user_trade_setting_service_1.UserTradeSettingService.getGas(username);
    const modeLabel = gasToModeLabel(gas.gas);
    const amountRows = [
        [(0, ui_helpers_1.actionButton)("0.5 SOL", (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "SET_AMOUNT", { mint, amount: 0.5 })), (0, ui_helpers_1.actionButton)("1 SOL", (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "SET_AMOUNT", { mint, amount: 1 })), (0, ui_helpers_1.actionButton)("3 SOL", (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "SET_AMOUNT", { mint, amount: 3 }))],
        [(0, ui_helpers_1.actionButton)("5 SOL", (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "SET_AMOUNT", { mint, amount: 5 })), (0, ui_helpers_1.actionButton)("10 SOL", (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "SET_AMOUNT", { mint, amount: 10 })), (0, ui_helpers_1.actionButton)("✏️ Custom", (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "CUSTOM_AMOUNT", { mint }))],
    ];
    const buyNowBtn = selectedAmount
        ? (0, ui_helpers_1.actionButton)("🟢 Buy Now", (0, home_dashboard_1.screenRouteCb)("BUY_CONFIRM", "OPEN", { mint, amount: selectedAmount }))
        : (0, ui_helpers_1.actionButton)("🟢 Buy Now", (0, home_dashboard_1.screenRouteCb)("BUY_ENTER_TOKEN", "OPEN", { mint }));
    const rows = [];
    rows.push(...amountRows);
    rows.push([(0, ui_helpers_1.actionButton)(`⚙ Slippage: ${sl.slippage}%`, (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "TOGGLE_SLIPPAGE", { mint }))]);
    rows.push([(0, ui_helpers_1.actionButton)(`⚡ Mode: ${modeLabel}`, (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "TOGGLE_MODE", { mint })), (0, ui_helpers_1.actionButton)("🛡 Shield", (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "TOGGLE_SHIELD", { mint }))]);
    rows.push([buyNowBtn]);
    rows.push([(0, ui_helpers_1.actionButton)("⬅️ Back", (0, home_dashboard_1.screenRouteCb)("BUY_ENTER_TOKEN")), (0, ui_helpers_1.actionButton)("🔄 Refresh", (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "REFRESH", { mint }))]);
    return (0, ui_helpers_1.buildKeyboard)(rows);
};
const renderBuyTokenOverview = async (bot, chatId, messageId, username, mint, selectedAmount) => {
    const user = await user_service_1.UserService.findOne({ username });
    const wallet = user?.wallet_address ?? "";
    // Basic token overview (Birdeye)
    const overview = await token_metadata_1.TokenService.getTokenOverview(mint);
    if (!overview) {
        const text = ["*🟢 Buy*", (0, ui_helpers_1.separatorLine)(), "", "❌ Token not found or unsupported.", "", "Paste a valid Solana mint address."].join("\n");
        await bot.editMessageText(text, { chat_id: chatId, message_id: messageId, parse_mode: "Markdown", reply_markup: (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("⬅️ Back", (0, home_dashboard_1.screenRouteCb)("BUY_ENTER_TOKEN")), (0, ui_helpers_1.actionButton)("🔄 Refresh", (0, home_dashboard_1.screenRouteCb)("BUY_ENTER_TOKEN", "REFRESH"))]]) });
        return;
    }
    // Save state so message input/callbacks know what we're viewing
    await ui_state_service_1.UiStateService.set(username, {
        screen_id: "BUY_TOKEN_OVERVIEW",
        chat_id: chatId,
        message_id: messageId,
        context: { mint, selectedAmount },
    });
    // Update msglog used by existing buyHandler/custom amount flow
    let solBal = 0;
    try {
        if (wallet) {
            const lamports = await config_1.connection.getBalance(new web3_js_1.PublicKey(wallet));
            solBal = (0, utils_1.fromWeiToValue)(lamports, 9);
        }
    }
    catch {
        // ignore
    }
    await msglog_service_1.MsgLogService.upsertByUsernameMsgId(username, messageId, {
        mint,
        wallet_address: wallet,
        chat_id: chatId,
        sol_amount: solBal,
    });
    const symbol = overview.symbol ?? overview.name ?? "TOKEN";
    const price = overview.price ?? 0;
    const liq = overview.liquidity ?? overview.liquidityUsd ?? 0;
    const mcap = overview.mc ?? overview.market_cap ?? overview.marketCap ?? 0;
    const text = [
        "*🟢 Buy*",
        "",
        `🪙 Token: *${symbol}*`,
        `💵 Price: *$${(0, utils_1.formatPrice)(Number(price))}*`,
        `💧 Liquidity: *$${(0, utils_1.formatKMB)(Number(liq))}*`,
        `📊 Market Cap: *$${(0, utils_1.formatKMB)(Number(mcap))}*`,
        "",
        `📄 Mint: \`${mint}\``,
        selectedAmount ? `\n✅ Selected: *${selectedAmount} SOL*` : "\n_Choose an amount first._",
    ].join("\n");
    const keyboard = await buildBuyOverviewKeyboard(username, mint, selectedAmount);
    await bot.editMessageText(text, {
        chat_id: chatId,
        message_id: messageId,
        parse_mode: "Markdown",
        disable_web_page_preview: true,
        reply_markup: keyboard,
    });
};
exports.renderBuyTokenOverview = renderBuyTokenOverview;
const handleBuyTokenInput = async (bot, msg) => {
    const username = msg.chat.username;
    if (!username)
        return false;
    const state = await ui_state_service_1.UiStateService.get(username);
    if (!state || state.screen_id !== "BUY_ENTER_TOKEN" || !state.context?.awaiting_token)
        return false;
    const input = (msg.text || "").trim();
    const chatId = state.chat_id;
    const messageId = state.message_id;
    if (!input)
        return true;
    if (!(0, utils_1.isValidWalletAddress)(input)) {
        // Keep user on input screen; show a small hint by editing the main message.
        const text = [
            "*🟢 Buy*",
            "",
            "❌ Invalid token address.",
            "Paste a Solana mint (32-44 chars base58).",
        ].join("\n");
        await bot.editMessageText(text, {
            chat_id: chatId,
            message_id: messageId,
            parse_mode: "Markdown",
            reply_markup: (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("⬅️ Back", (0, home_dashboard_1.screenRouteCb)("HOME_DASHBOARD")), (0, ui_helpers_1.actionButton)("🔄 Refresh", (0, home_dashboard_1.screenRouteCb)("BUY_ENTER_TOKEN", "REFRESH"))]]),
        });
        return true;
    }
    await (0, exports.renderBuyTokenOverview)(bot, chatId, messageId, username, input);
    return true;
};
exports.handleBuyTokenInput = handleBuyTokenInput;
const renderBuyConfirm = async (bot, chatId, messageId, username, mint, amount) => {
    await ui_state_service_1.UiStateService.set(username, {
        screen_id: "BUY_CONFIRM",
        chat_id: chatId,
        message_id: messageId,
        context: { mint, amount },
    });
    const text = [
        "*🟢 Buy — Confirm*",
        "",
        `Token: \`${mint}\``,
        `Amount: *${amount} SOL*`,
        "",
        "Confirm purchase?",
    ].join("\n");
    const rows = [
        [(0, ui_helpers_1.actionButton)("✅ Confirm", (0, home_dashboard_1.screenRouteCb)("BUY_CONFIRM", "CONFIRM", { mint, amount })), (0, ui_helpers_1.actionButton)("❌ Cancel", (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "OPEN", { mint }))],
        [(0, ui_helpers_1.actionButton)("⬅️ Back", (0, home_dashboard_1.screenRouteCb)("BUY_TOKEN_OVERVIEW", "OPEN", { mint })), (0, ui_helpers_1.actionButton)("🔄 Refresh", (0, home_dashboard_1.screenRouteCb)("BUY_CONFIRM", "REFRESH", { mint, amount }))],
    ];
    await bot.editMessageText(text, { chat_id: chatId, message_id: messageId, parse_mode: "Markdown", reply_markup: (0, ui_helpers_1.buildKeyboard)(rows) });
    // Ensure msglog exists for this message so buyHandler can read mint
    const user = await user_service_1.UserService.findOne({ username });
    const wallet = user?.wallet_address ?? "";
    let solBal = 0;
    try {
        if (wallet) {
            const lamports = await config_1.connection.getBalance(new web3_js_1.PublicKey(wallet));
            solBal = (0, utils_1.fromWeiToValue)(lamports, 9);
        }
    }
    catch { }
    await msglog_service_1.MsgLogService.upsertByUsernameMsgId(username, messageId, {
        mint,
        wallet_address: wallet,
        chat_id: chatId,
        sol_amount: solBal,
    });
};
exports.renderBuyConfirm = renderBuyConfirm;
const handleBuyCallbacks = async (bot, callbackMessage, data) => {
    const chatId = callbackMessage.chat.id;
    const messageId = callbackMessage.message_id;
    const username = callbackMessage.chat.username;
    if (!username)
        return;
    const action = data.action || "OPEN";
    if (data.screen_id === "BUY_ENTER_TOKEN") {
        await (0, exports.renderBuyEnterToken)(bot, chatId, messageId, username);
        return;
    }
    if (data.screen_id === "BUY_TOKEN_OVERVIEW") {
        const mint = data.mint || (await ui_state_service_1.UiStateService.get(username))?.context?.mint;
        if (!mint) {
            await (0, exports.renderBuyEnterToken)(bot, chatId, messageId, username);
            return;
        }
        if (action === "SET_AMOUNT") {
            const amount = Number(data.amount);
            await (0, exports.renderBuyTokenOverview)(bot, chatId, messageId, username, mint, amount);
            return;
        }
        if (action === "CUSTOM_AMOUNT") {
            // Reuse existing flow (force-reply) to keep business logic intact.
            await (0, trade_screen_1.buyCustomAmountScreenHandler)(bot, callbackMessage);
            return;
        }
        if (action === "TOGGLE_SLIPPAGE") {
            const cur = await user_trade_setting_service_1.UserTradeSettingService.getSlippage(username);
            const next = SLIPPAGE_PRESETS[(SLIPPAGE_PRESETS.indexOf(cur.slippage) + 1) % SLIPPAGE_PRESETS.length] || 20;
            await user_trade_setting_service_1.UserTradeSettingService.setSlippage(username, { slippage: next, slippagebps: next * 100 });
            const st = await ui_state_service_1.UiStateService.get(username);
            const selectedAmount = st?.context?.selectedAmount;
            await (0, exports.renderBuyTokenOverview)(bot, chatId, messageId, username, mint, selectedAmount);
            return;
        }
        if (action === "TOGGLE_MODE") {
            const cur = await user_trade_setting_service_1.UserTradeSettingService.getGas(username);
            const next = user_trade_setting_service_1.UserTradeSettingService.getNextGasFeeOption(cur.gas);
            await user_trade_setting_service_1.UserTradeSettingService.setGas(username, { gas: next, value: cur.value });
            const st = await ui_state_service_1.UiStateService.get(username);
            const selectedAmount = st?.context?.selectedAmount;
            await (0, exports.renderBuyTokenOverview)(bot, chatId, messageId, username, mint, selectedAmount);
            return;
        }
        // Shield toggle is UI-only for now (real MEV routing can be wired later)
        if (action === "TOGGLE_SHIELD") {
            const st = await ui_state_service_1.UiStateService.get(username);
            const enabled = Boolean(st?.context?.shield);
            await ui_state_service_1.UiStateService.set(username, {
                screen_id: "BUY_TOKEN_OVERVIEW",
                chat_id: chatId,
                message_id: messageId,
                context: { ...(st?.context || {}), mint, shield: !enabled },
            });
            const selectedAmount = st?.context?.selectedAmount;
            await (0, exports.renderBuyTokenOverview)(bot, chatId, messageId, username, mint, selectedAmount);
            return;
        }
        // OPEN/REFRESH
        const st = await ui_state_service_1.UiStateService.get(username);
        const selectedAmount = st?.context?.selectedAmount;
        await (0, exports.renderBuyTokenOverview)(bot, chatId, messageId, username, mint, selectedAmount);
        return;
    }
    if (data.screen_id === "BUY_CONFIRM") {
        const mint = data.mint;
        const amount = Number(data.amount);
        if (!mint || !amount) {
            await (0, exports.renderBuyEnterToken)(bot, chatId, messageId, username);
            return;
        }
        if (action === "CONFIRM") {
            // Execute using existing buyHandler for correctness
            await (0, trade_screen_1.buyHandler)(bot, callbackMessage, amount);
            return;
        }
        await (0, exports.renderBuyConfirm)(bot, chatId, messageId, username, mint, amount);
        return;
    }
};
exports.handleBuyCallbacks = handleBuyCallbacks;
