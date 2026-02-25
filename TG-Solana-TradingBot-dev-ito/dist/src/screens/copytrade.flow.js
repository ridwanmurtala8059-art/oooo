"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleCopyTradeText = exports.handleCopyTradeCallback = exports.renderCopyTradeScreen = void 0;
const ui_state_service_1 = require("../services/ui.state.service");
const home_dashboard_1 = require("./home.dashboard");
const ui_helpers_1 = require("./ui.helpers");
const copy_trade_model_1 = require("../models/copy.trade.model");
const short = (a) => (a.length > 10 ? `${a.slice(0, 4)}…${a.slice(-4)}` : a);
const renderCopyTradeScreen = async (bot, chatId, messageId, username) => {
    const items = await copy_trade_model_1.CopyTradeModel.find({ username }).sort({ createdAt: -1 }).limit(25).lean();
    let text = "🧠 *Copy Trade*\n\n";
    text += "Paste a wallet address you want to copy.\n";
    text += "Smart engine is active ✅ (mirrors buy/sell with limits)\n\n";
    if (!items.length) {
        text += "No copy targets yet.";
    }
    else {
        text += `*Your Targets* (latest ${Math.min(items.length, 25)})\n`;
        items.forEach((t, i) => {
            const status = t.is_active ? "🟢" : "🔴";
            text += `\n${i + 1}. ${status} ${short(t.target_wallet)}  •  ${Number(t.default_copy_amount_sol || 0.5)} SOL  •  Max ${Number(t.max_position_sol || 2)} SOL`;
            text += `\n    ⚙ /limits_${t._id}`;
        });
    }
    const keyboard = (0, ui_helpers_1.buildKeyboard)([
        [(0, ui_helpers_1.actionButton)("➕ Add Wallet", "copy_add")],
        [(0, ui_helpers_1.actionButton)("📜 Active Copies", "copy_list")],
        [(0, ui_helpers_1.actionButton)("🔄 Refresh", (0, home_dashboard_1.screenRouteCb)("COPY_TRADE")), (0, ui_helpers_1.actionButton)("🔙 Back", (0, home_dashboard_1.screenRouteCb)("HOME_DASHBOARD"))],
    ]);
    await bot.editMessageText(text, {
        chat_id: chatId,
        message_id: messageId,
        parse_mode: "Markdown",
        reply_markup: keyboard,
    });
};
exports.renderCopyTradeScreen = renderCopyTradeScreen;
const handleCopyTradeCallback = async (bot, callbackQuery, data) => {
    const msg = callbackQuery.message;
    const chatId = msg.chat.id;
    const messageId = msg.message_id;
    const username = callbackQuery.from?.username;
    if (!username)
        return;
    const cmd = data.command;
    if (cmd === "copy_add") {
        await ui_state_service_1.UiStateService.set(username, {
            screen_id: "COPY_TRADE",
            chat_id: chatId,
            message_id: messageId,
            context: { step: "WALLET", draft: {} },
        });
        const keyboard = (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("❌ Cancel", (0, home_dashboard_1.screenRouteCb)("COPY_TRADE"))]]);
        await bot.editMessageText("🧠 *Copy Trade*\n\nPaste wallet address to copy:", {
            chat_id: chatId,
            message_id: messageId,
            parse_mode: "Markdown",
            reply_markup: keyboard,
        });
        return;
    }
    if (cmd === "copy_confirm") {
        const ui = await ui_state_service_1.UiStateService.get(username);
        const draft = (ui?.context?.draft || {});
        if (!draft.target_wallet) {
            await (0, exports.renderCopyTradeScreen)(bot, chatId, messageId, username);
            return;
        }
        await copy_trade_model_1.CopyTradeModel.updateOne({ username, target_wallet: draft.target_wallet }, { $setOnInsert: { is_active: true, is_paused: false, default_copy_amount_sol: 0.5, max_position_sol: 2, last_seen_signature: "" } }, { upsert: true });
        await ui_state_service_1.UiStateService.clear(username);
        await (0, exports.renderCopyTradeScreen)(bot, chatId, messageId, username);
        return;
    }
    if (cmd === "copy_cancel") {
        await ui_state_service_1.UiStateService.clear(username);
        await (0, exports.renderCopyTradeScreen)(bot, chatId, messageId, username);
        return;
    }
};
exports.handleCopyTradeCallback = handleCopyTradeCallback;
const handleCopyTradeText = async (bot, msg, username) => {
    const ui = await ui_state_service_1.UiStateService.get(username);
    if (!ui || ui.screen_id !== "COPY_TRADE")
        return false;
    const chatId = ui.chat_id;
    const messageId = ui.message_id;
    const step = ui.context?.step;
    const draft = (ui.context?.draft || {});
    const text = (msg.text || "").trim();
    if (!text)
        return true;
    if (step === "DEFAULT" || step === "MAX") {
        const num = Number(text);
        if (Number.isNaN(num) || num <= 0) {
            await bot.sendMessage(chatId, "❌ Enter a valid number (SOL).");
            return true;
        }
        const editingId = draft.editingId;
        if (!editingId) {
            await ui_state_service_1.UiStateService.clear(username);
            return true;
        }
        if (step === "DEFAULT") {
            await copy_trade_model_1.CopyTradeModel.updateOne({ _id: editingId, username }, { $set: { default_copy_amount_sol: num } });
        }
        else {
            await copy_trade_model_1.CopyTradeModel.updateOne({ _id: editingId, username }, { $set: { max_position_sol: num } });
        }
        await ui_state_service_1.UiStateService.clear(username);
        await bot.sendMessage(chatId, "✅ Updated.");
        // reopen detail
        const fakeCb = { message: { chat: { id: chatId }, message_id: messageId }, from: { username } };
        await (0, exports.handleCopyTradeCallback)(bot, fakeCb, { command: "copy_open", id: editingId });
        return true;
    }
    if (step === "WALLET") {
        if (text.length < 32 || text.length > 60) {
            await bot.sendMessage(chatId, "❌ Invalid wallet. Paste a valid address.");
            return true;
        }
        draft.target_wallet = text;
        await ui_state_service_1.UiStateService.set(username, { ...ui, context: { step: "CONFIRM", draft } });
        const confirmText = `✅ Wallet saved: \`${text}\`\n\nTap confirm to add.`;
        const keyboard = (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("✅ Confirm", "copy_confirm"), (0, ui_helpers_1.actionButton)("❌ Cancel", "copy_cancel")]]);
        await bot.sendMessage(chatId, confirmText, { parse_mode: "Markdown", reply_markup: keyboard });
        return true;
    }
    return true;
};
exports.handleCopyTradeText = handleCopyTradeText;
