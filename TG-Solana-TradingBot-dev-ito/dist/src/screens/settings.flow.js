"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleSettingsTextInput = exports.handleSettingsCallbacks = exports.renderSettingsScreen = void 0;
const ui_helpers_1 = require("./ui.helpers");
const ui_state_service_1 = require("../services/ui.state.service");
const user_service_1 = require("../services/user.service");
const user_trade_setting_service_1 = require("../services/user.trade.setting.service");
const user_ui_pref_service_1 = require("../services/user.ui.pref.service");
const SETTINGS_SCREEN = "SETTINGS";
const modeToGas = (mode) => {
    switch (mode) {
        case "Fast":
            return user_trade_setting_service_1.GasFeeEnum.LOW;
        case "Turbo":
            return user_trade_setting_service_1.GasFeeEnum.MEDIUM;
        case "Ultra":
            return user_trade_setting_service_1.GasFeeEnum.HIGH;
        case "Custom":
            return user_trade_setting_service_1.GasFeeEnum.CUSTOM;
        default:
            return user_trade_setting_service_1.GasFeeEnum.LOW;
    }
};
const gasToMode = (gas) => {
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
const boolDot = (v) => (v ? "🟢" : "🔴");
const fmtSol = (v) => {
    const n = typeof v === "number" && Number.isFinite(v) ? v : 0;
    if (n === 0)
        return "0";
    if (n >= 1)
        return n.toFixed(2);
    if (n >= 0.1)
        return n.toFixed(3);
    return n.toFixed(4);
};
const langLabel = (code) => {
    switch (code) {
        case "en":
            return "English";
        case "zh":
            return "中文";
        case "ru":
            return "Русский";
        case "ko":
            return "한국어";
        case "ja":
            return "日本語";
        case "id":
            return "Bahasa Indonesia";
        default:
            return "English";
    }
};
const renderSettingsScreen = async (bot, chatId, messageId, username) => {
    const prefs = await user_ui_pref_service_1.UserUiPrefService.get(username);
    // Try to sync mode with existing gas settings if present
    const gas = await user_trade_setting_service_1.UserTradeSettingService.getGas(username);
    const mode = gasToMode(gas.gas);
    if (mode !== prefs.priority_mode) {
        await user_ui_pref_service_1.UserUiPrefService.set(username, { priority_mode: mode });
    }
    // Pro mode layout (advanced_mode ON)
    if (prefs.advanced_mode) {
        const priorityText = prefs.priority_mode === "Custom"
            ? `Custom (${fmtSol(prefs.custom_priority_fee_sol)} SOL)`
            : prefs.priority_mode;
        const text = [
            "⚙️ *Settings (Pro)*",
            "",
            `⚡ *Priority Fees:* ${priorityText}`,
            `🛡 *MEV Protect:* Buys ${boolDot(prefs.mev_protect_buys)} | Sells ${boolDot(prefs.mev_protect_sells)}`,
            `💸 *MEV Tip:* ${fmtSol(prefs.mev_tip_sol)} SOL`,
            "",
            `🧾 Confirm Trades: ${boolDot(prefs.confirm_trades)}`,
            `🛑 Sell Protection: ${boolDot(prefs.sell_protection)}`,
            `👁️ Show Tokens: ${boolDot(prefs.show_tokens)}`,
            `📈 PnL Cards: ${boolDot(prefs.pnl_cards)}`,
            `🖼️ Chart Preview: ${boolDot(prefs.chart_preview)}`,
            "",
            `🌍 Language: *${langLabel(prefs.language)}*`,
        ].join("\n");
        const kb = (0, ui_helpers_1.buildKeyboard)([
            [(0, ui_helpers_1.actionButton)(`⚡ Fast ${prefs.priority_mode === "Fast" ? "✅" : ""}`.trim(), "set_fast"), (0, ui_helpers_1.actionButton)(`⚡ Turbo ${prefs.priority_mode === "Turbo" ? "✅" : ""}`.trim(), "set_turbo")],
            [(0, ui_helpers_1.actionButton)(`⚡ Ultra ${prefs.priority_mode === "Ultra" ? "✅" : ""}`.trim(), "set_ultra"), (0, ui_helpers_1.actionButton)(`✏️ Custom ${prefs.priority_mode === "Custom" ? "✅" : ""}`.trim(), "set_custom_priority")],
            [(0, ui_helpers_1.actionButton)(`🛡 MEV Buys ${prefs.mev_protect_buys ? "✅" : ""}`.trim(), "toggle_mev_buys"), (0, ui_helpers_1.actionButton)(`🛡 MEV Sells ${prefs.mev_protect_sells ? "✅" : ""}`.trim(), "toggle_mev_sells")],
            [(0, ui_helpers_1.actionButton)("✏️ MEV Tip", "custom_mev_tip"), (0, ui_helpers_1.actionButton)(`💸 ${fmtSol(prefs.mev_tip_sol)} SOL`, "custom_mev_tip")],
            [(0, ui_helpers_1.actionButton)(`🧾 Confirm ${prefs.confirm_trades ? "✅" : ""}`.trim(), "toggle_confirm"), (0, ui_helpers_1.actionButton)(`🛑 Protect ${prefs.sell_protection ? "✅" : ""}`.trim(), "toggle_protect")],
            [(0, ui_helpers_1.actionButton)(`👁️ Show Tokens ${prefs.show_tokens ? "✅" : ""}`.trim(), "toggle_show_tokens")],
            [(0, ui_helpers_1.actionButton)(`📈 PnL ${prefs.pnl_cards ? "✅" : ""}`.trim(), "toggle_pnl"), (0, ui_helpers_1.actionButton)(`🖼️ Charts ${prefs.chart_preview ? "✅" : ""}`.trim(), "toggle_charts")],
            [(0, ui_helpers_1.actionButton)(`🌍 ${langLabel(prefs.language)}`, "lang_menu"), (0, ui_helpers_1.actionButton)(`🎚 ${prefs.advanced_mode ? "Advanced" : "Simple"} →`, "toggle_advanced")],
            [(0, ui_helpers_1.actionButton)("🔄 Refresh", "scr_settings"), (0, ui_helpers_1.actionButton)("⬅️ Back", "home_dashboard")],
        ]);
        await bot.editMessageText(text, {
            chat_id: chatId,
            message_id: messageId,
            parse_mode: "Markdown",
            reply_markup: kb,
        }).catch((err) => {
            // Ignore "message is not modified" errors
            if (err.message && err.message.includes("message is not modified")) {
                console.log(`[SETTINGS] Message not modified (expected)`);
                return;
            }
            throw err;
        });
        return;
    }
    const text = [
        "⚙️ *Coin Hunter Settings*",
        "",
        "⚡ *Priority Mode*",
        "Fast / Turbo / Ultra / Custom",
        "",
        `${boolDot(prefs.mev_protect_buys)} 🛡 MEV Protect (Buys)`,
        `${boolDot(prefs.mev_protect_sells)} 🛡 MEV Protect (Sells)`,
        "",
        `${boolDot(prefs.confirm_trades)} ✅ Confirm Trades`,
        `${boolDot(prefs.sell_protection)} 🧯 Sell Protection`,
        `${boolDot(prefs.show_tokens)} 👁 Show/Hide Tokens`,
        "",
        `${boolDot(prefs.pnl_cards)} 📊 PnL Cards`,
        `${boolDot(prefs.chart_preview)} 📈 Chart Preview`,
        "",
        `🌍 Language: *${langLabel(prefs.language)}*`,
        `🎚 Mode: *${prefs.advanced_mode ? "Advanced" : "Simple"}*`,
    ].join("\n");
    const kb = (0, ui_helpers_1.buildKeyboard)([
        [(0, ui_helpers_1.actionButton)(`${prefs.priority_mode === "Fast" ? "✅ " : ""}Fast 🐎`, "set_fast"), (0, ui_helpers_1.actionButton)(`${prefs.priority_mode === "Turbo" ? "✅ " : ""}Turbo 🚀`, "set_turbo")],
        [(0, ui_helpers_1.actionButton)(`${prefs.priority_mode === "Ultra" ? "✅ " : ""}Ultra ⚡`, "set_ultra"), (0, ui_helpers_1.actionButton)(`${prefs.priority_mode === "Custom" ? "✅ " : ""}Custom ✏️`, "set_custom_priority")],
        [(0, ui_helpers_1.actionButton)(`${boolDot(prefs.mev_protect_buys)} MEV Protect (Buys)`, "toggle_mev_buys"), (0, ui_helpers_1.actionButton)(`${boolDot(prefs.mev_protect_sells)} MEV Protect (Sells)`, "toggle_mev_sells")],
        [(0, ui_helpers_1.actionButton)(`${boolDot(prefs.confirm_trades)} Confirm Trades`, "toggle_confirm"), (0, ui_helpers_1.actionButton)(`${boolDot(prefs.sell_protection)} Sell Protection`, "toggle_protect")],
        [(0, ui_helpers_1.actionButton)(`${boolDot(prefs.show_tokens)} Show/Hide Tokens`, "toggle_show_tokens")],
        [(0, ui_helpers_1.actionButton)(`${boolDot(prefs.pnl_cards)} PnL Cards`, "toggle_pnl"), (0, ui_helpers_1.actionButton)(`${boolDot(prefs.chart_preview)} Chart Preview`, "toggle_charts")],
        [(0, ui_helpers_1.actionButton)("🟢 Buy Defaults", "open_buy_settings"), (0, ui_helpers_1.actionButton)("🔴 Sell Defaults", "open_sell_settings")],
        [(0, ui_helpers_1.actionButton)("👛 Wallets", "scr_wallets"), (0, ui_helpers_1.actionButton)("🔐 Account Security (PIN)", "open_pin")],
        [(0, ui_helpers_1.actionButton)(`🌍 ${langLabel(prefs.language)}`, "open_lang"), (0, ui_helpers_1.actionButton)(`🎚 ${prefs.advanced_mode ? "Advanced" : "Simple"} →`, "toggle_advanced")],
        [(0, ui_helpers_1.actionButton)("🔙 Back", "home_dashboard"), (0, ui_helpers_1.actionButton)("🔄 Refresh", "scr_settings")],
    ]);
    await bot.editMessageText(text, {
        chat_id: chatId,
        message_id: messageId,
        parse_mode: "Markdown",
        reply_markup: kb,
        disable_web_page_preview: true,
    }).catch((err) => {
        // Ignore "message is not modified" errors
        if (err && err.message && err.message.includes("message is not modified")) {
            console.log(`[SETTINGS] Message not modified (expected)`);
            return;
        }
        throw err;
    });
    await ui_state_service_1.UiStateService.set(username, { screen_id: SETTINGS_SCREEN, chat_id: chatId, message_id: messageId, context: { awaiting: null } });
};
exports.renderSettingsScreen = renderSettingsScreen;
const renderLanguagePicker = async (bot, chatId, messageId, username) => {
    const prefs = await user_ui_pref_service_1.UserUiPrefService.get(username);
    const langs = ["en", "zh", "ru", "ko", "ja", "id"];
    const choices = [
        [
            { code: "en", label: "English" },
            { code: "zh", label: "中文" },
        ],
        [
            { code: "ru", label: "Русский" },
            { code: "ko", label: "한국어" },
        ],
        [
            { code: "ja", label: "日本語" },
            { code: "id", label: "Bahasa Indonesia" },
        ],
    ];
    const kb = (0, ui_helpers_1.buildKeyboard)([
        ...choices.map((r) => r.map((x) => (0, ui_helpers_1.actionButton)(`${prefs.language === x.code ? "✅ " : ""}${x.label}`, `lang_${x.code}`))),
        [(0, ui_helpers_1.actionButton)("🔙 Back", "scr_settings"), (0, ui_helpers_1.actionButton)("🔄 Refresh", "scr_settings")],
    ]);
    await bot.editMessageText("🌍 *Language*\n\nSelect your preferred language.", {
        chat_id: chatId,
        message_id: messageId,
        parse_mode: "Markdown",
        reply_markup: kb,
    }).catch((err) => {
        // Ignore "message is not modified" errors
        if (err.message && err.message.includes("message is not modified")) {
            console.log(`[SETTINGS] Message not modified (expected)`);
            return;
        }
        throw err;
    });
};
const handleSettingsCallbacks = async (bot, callbackMessage, data) => {
    const chatId = callbackMessage.chat.id;
    const messageId = callbackMessage.message_id;
    const user = await user_service_1.UserService.findOne({ chat_id: String(chatId) });
    const username = user?.username;
    if (!username)
        return;
    const action = data.action ?? "OPEN";
    if (action === "OPEN" || action === "REFRESH") {
        await (0, exports.renderSettingsScreen)(bot, chatId, messageId, username);
        return;
    }
    if (action === "OPEN_LANG") {
        await renderLanguagePicker(bot, chatId, messageId, username);
        return;
    }
    if (action === "SET_LANG") {
        const lang = data.lang;
        await user_ui_pref_service_1.UserUiPrefService.set(username, { language: lang });
        await (0, exports.renderSettingsScreen)(bot, chatId, messageId, username);
        return;
    }
    if (action === "SET_MODE") {
        const mode = data.mode ?? "Fast";
        await user_ui_pref_service_1.UserUiPrefService.set(username, { priority_mode: mode });
        const gas = modeToGas(mode);
        if (gas !== user_trade_setting_service_1.GasFeeEnum.CUSTOM) {
            await user_trade_setting_service_1.UserTradeSettingService.setGas(username, { gas });
        }
        await (0, exports.renderSettingsScreen)(bot, chatId, messageId, username);
        return;
    }
    if (action === "CUSTOM_PRIORITY") {
        await user_ui_pref_service_1.UserUiPrefService.set(username, { priority_mode: "Custom" });
        await ui_state_service_1.UiStateService.set(username, {
            screen_id: SETTINGS_SCREEN,
            chat_id: chatId,
            message_id: messageId,
            context: { awaiting: "custom_priority_fee" },
        });
        await bot.editMessageText("✏️ *Custom Priority Fee*\n\nSend a number in SOL (example: `0.0015`).\n\nThis affects priority/gas settings.", { chat_id: chatId, message_id: messageId, parse_mode: "Markdown", reply_markup: (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("🔙 Back", "scr_settings")]]) });
        return;
    }
    if (action === "CUSTOM_MEV_TIP") {
        await ui_state_service_1.UiStateService.set(username, {
            screen_id: SETTINGS_SCREEN,
            chat_id: chatId,
            message_id: messageId,
            context: { awaiting: "custom_mev_tip" },
        });
        await bot.editMessageText("🛡️ *MEV Tip (Pro)*\n\nSend a number in SOL (example: `0.002`).\n\nThis is used when *MEV Protect* is enabled.", { chat_id: chatId, message_id: messageId, parse_mode: "Markdown", reply_markup: (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("🔙 Back", "scr_settings")]]) });
        return;
    }
    if (action === "TOGGLE") {
        const key = String(data.key || "");
        console.log(`[SETTINGS] TOGGLE action: key=${key}`);
        if (key === "pnl_cards" || key === "chart_preview") {
            await bot.answerCallbackQuery({ callback_query_id: callbackMessage.id, text: "🏗 Under construction", show_alert: false }).catch(() => { });
            await (0, exports.renderSettingsScreen)(bot, chatId, messageId, username);
            return;
        }
        const prefs = await user_ui_pref_service_1.UserUiPrefService.get(username);
        console.log(`[SETTINGS] Current pref '${key}' = ${prefs[key]}`);
        if (!(key in prefs)) {
            console.log(`[SETTINGS] Key '${key}' not found in prefs! Available: ${Object.keys(prefs).join(", ")}`);
            await (0, exports.renderSettingsScreen)(bot, chatId, messageId, username);
            return;
        }
        const nextVal = !prefs[key];
        console.log(`[SETTINGS] Toggling ${key}: ${prefs[key]} -> ${nextVal}`);
        // @ts-ignore
        await user_ui_pref_service_1.UserUiPrefService.set(username, { [key]: nextVal });
        console.log(`[SETTINGS] Saved to DB`);
        await (0, exports.renderSettingsScreen)(bot, chatId, messageId, username);
        return;
    }
    if (action === "OPEN_LEGACY") {
        // Handle Buy/Sell specific settings
        if (data.target === "BUY_SETTINGS") {
            const text = [
                "🟢 *Buy Default Settings*",
                "━━━━━━━━━━━━━━━━━━━",
                "",
                "Default amounts and behaviors\nwhen buying tokens.",
                "",
            ].join("\n");
            const kb = (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("📋 Preset Amounts", "preset_setting")], [(0, ui_helpers_1.actionButton)("⚙️ Auto Buy", "open_buy_settings")], [(0, ui_helpers_1.actionButton)("🔙 Back", "scr_settings")]]);
            await bot.editMessageText(text, { chat_id: chatId, message_id: messageId, parse_mode: "Markdown", reply_markup: kb });
            return;
        }
        if (data.target === "SELL_SETTINGS") {
            const text = [
                "🔴 *Sell Default Settings*",
                "━━━━━━━━━━━━━━━━━━━",
                "",
                "Default amounts and behaviors\nwhen selling tokens.",
                "",
            ].join("\n");
            const kb = (0, ui_helpers_1.buildKeyboard)([[(0, ui_helpers_1.actionButton)("📋 Preset Amounts", "preset_setting")], [(0, ui_helpers_1.actionButton)("⚙️ Auto Sell", "open_sell_settings")], [(0, ui_helpers_1.actionButton)("🔙 Back", "scr_settings")]]);
            await bot.editMessageText(text, { chat_id: chatId, message_id: messageId, parse_mode: "Markdown", reply_markup: kb });
            return;
        }
        // Keep compatibility with existing deep settings screens if you want them later.
        await (0, exports.renderSettingsScreen)(bot, chatId, messageId, username);
        return;
    }
    if (action === "OPEN_PIN") {
        await bot.answerCallbackQuery({ callback_query_id: callbackMessage.id, text: "PIN setup coming next step." }).catch(() => { });
        await (0, exports.renderSettingsScreen)(bot, chatId, messageId, username);
        return;
    }
    // fallback
    await (0, exports.renderSettingsScreen)(bot, chatId, messageId, username);
};
exports.handleSettingsCallbacks = handleSettingsCallbacks;
const handleSettingsTextInput = async (bot, msg) => {
    const chatId = msg.chat.id;
    const user = await user_service_1.UserService.findOne({ chat_id: String(chatId) });
    const username = user?.username;
    if (!username)
        return false;
    const state = await ui_state_service_1.UiStateService.get(username);
    if (!state || state.screen_id !== SETTINGS_SCREEN)
        return false;
    const text = (msg.text || "").trim();
    if (state.context?.awaiting === "custom_priority_fee") {
        const num = Number(text);
        if (!Number.isFinite(num) || num <= 0) {
            await bot.sendMessage(chatId, "❌ Invalid amount. Send a number like 0.0015").catch(() => { });
            return true;
        }
        await user_trade_setting_service_1.UserTradeSettingService.setGas(username, { gas: user_trade_setting_service_1.GasFeeEnum.CUSTOM, value: num });
        await user_ui_pref_service_1.UserUiPrefService.set(username, { priority_mode: "Custom", custom_priority_fee_sol: num });
        // return to settings screen
        await (0, exports.renderSettingsScreen)(bot, state.chat_id, state.message_id, username);
        await ui_state_service_1.UiStateService.set(username, { ...state, context: { awaiting: null } });
        return true;
    }
    if (state.context?.awaiting === "custom_mev_tip") {
        const num = Number(text);
        if (!Number.isFinite(num) || num < 0 || num > 0.5) {
            await bot
                .sendMessage(chatId, "❌ Invalid amount. Send a number in SOL (example: 0.002). Max: 0.5 SOL")
                .catch(() => { });
            return true;
        }
        await user_ui_pref_service_1.UserUiPrefService.set(username, { mev_tip_sol: num });
        // return to settings screen
        await (0, exports.renderSettingsScreen)(bot, state.chat_id, state.message_id, username);
        await ui_state_service_1.UiStateService.set(username, { ...state, context: { awaiting: null } });
        return true;
    }
    return false;
};
exports.handleSettingsTextInput = handleSettingsTextInput;
