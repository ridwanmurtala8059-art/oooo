import TelegramBot, { CallbackQuery, Message } from "node-telegram-bot-api";
import { UiStateService } from "../services/ui.state.service";
import { screenRouteCb } from "./home.dashboard";
import { buildKeyboard, actionButton } from "./ui.helpers";
import { CopyTradeModel } from "../models/copy.trade.model";

const short = (a: string) => (a.length > 10 ? `${a.slice(0, 4)}…${a.slice(-4)}` : a);

type CopyDraft = { target_wallet?: string; default_copy_amount_sol?: number; max_position_sol?: number; editingId?: string };

export const renderCopyTradeScreen = async (
  bot: TelegramBot,
  chatId: number,
  messageId: number,
  username: string
) => {
  const items = await CopyTradeModel.find({ username }).sort({ createdAt: -1 }).limit(25).lean();

  let text = "🧠 *Copy Trade*\n\n";
  text += "Paste a wallet address you want to copy.\n";
  text += "Smart engine is active ✅ (mirrors buy/sell with limits)\n\n";

  if (!items.length) {
    text += "No copy targets yet.";
  } else {
    text += `*Your Targets* (latest ${Math.min(items.length, 25)})\n`;
    items.forEach((t: any, i: number) => {
      const status = t.is_active ? "🟢" : "🔴";
      text += `\n${i + 1}. ${status} ${short(t.target_wallet)}  •  ${Number(t.default_copy_amount_sol||0.5)} SOL  •  Max ${Number(t.max_position_sol||2)} SOL`;
      text += `\n    ⚙ /limits_${t._id}`;
    });
  }

  const keyboard = buildKeyboard([
    [actionButton("➕ Add Wallet", "copy_add")],
    [actionButton("📜 Active Copies", "copy_list")],
    [actionButton("🔄 Refresh", screenRouteCb("COPY_TRADE")), actionButton("🔙 Back", screenRouteCb("HOME_DASHBOARD"))],
  ]);

  await bot.editMessageText(text, {
    chat_id: chatId,
    message_id: messageId,
    parse_mode: "Markdown",
    reply_markup: keyboard,
  });
};

export const handleCopyTradeCallback = async (
  bot: TelegramBot,
  callbackQuery: CallbackQuery,
  data: any
) => {
  const msg = callbackQuery.message as any;
  const chatId = msg.chat.id;
  const messageId = msg.message_id;
  const username = callbackQuery.from?.username;
  if (!username) return;

  const cmd = data.command;

  if (cmd === "copy_add") {
    await UiStateService.set(username, {
      screen_id: "COPY_TRADE",
      chat_id: chatId,
      message_id: messageId,
      context: { step: "WALLET", draft: {} as CopyDraft },
    });
    const keyboard = buildKeyboard([[actionButton("❌ Cancel", screenRouteCb("COPY_TRADE"))]]);
    await bot.editMessageText("🧠 *Copy Trade*\n\nPaste wallet address to copy:", {
      chat_id: chatId,
      message_id: messageId,
      parse_mode: "Markdown",
      reply_markup: keyboard,
    });
    return;
  }

  if (cmd === "copy_confirm") {
    const ui = await UiStateService.get(username);
    const draft = (ui?.context?.draft || {}) as CopyDraft;
    if (!draft.target_wallet) {
      await renderCopyTradeScreen(bot, chatId, messageId, username);
      return;
    }

    await CopyTradeModel.updateOne(
      { username, target_wallet: draft.target_wallet },
      { $setOnInsert: { is_active: true, is_paused: false, default_copy_amount_sol: 0.5, max_position_sol: 2, last_seen_signature: "" } },
      { upsert: true }
    );

    await UiStateService.clear(username);
    await renderCopyTradeScreen(bot, chatId, messageId, username);
    return;
  }

  if (cmd === "copy_cancel") {
    await UiStateService.clear(username);
    await renderCopyTradeScreen(bot, chatId, messageId, username);
    return;
  }
};

export const handleCopyTradeText = async (bot: TelegramBot, msg: Message, username: string) => {
  const ui = await UiStateService.get(username);
  if (!ui || ui.screen_id !== "COPY_TRADE") return false;

  const chatId = (ui as any).chat_id;
  const messageId = (ui as any).message_id;
  const step = ui.context?.step;
  const draft = (ui.context?.draft || {}) as CopyDraft;
  const text = (msg.text || "").trim();
  if (!text) return true;


  if (step === "DEFAULT" || step === "MAX") {
    const num = Number(text);
    if (Number.isNaN(num) || num <= 0) {
      await bot.sendMessage(chatId, "❌ Enter a valid number (SOL).");
      return true;
    }
    const editingId = (draft as any).editingId;
    if (!editingId) { await UiStateService.clear(username); return true; }

    if (step === "DEFAULT") {
      await CopyTradeModel.updateOne({ _id: editingId, username }, { $set: { default_copy_amount_sol: num } });
    } else {
      await CopyTradeModel.updateOne({ _id: editingId, username }, { $set: { max_position_sol: num } });
    }

    await UiStateService.clear(username);
    await bot.sendMessage(chatId, "✅ Updated.");
    // reopen detail
    const fakeCb: any = { message: { chat: { id: chatId }, message_id: messageId }, from: { username } };
    await handleCopyTradeCallback(bot as any, fakeCb, { command: "copy_open", id: editingId });
    return true;
  }

  if (step === "WALLET") {
    if (text.length < 32 || text.length > 60) {
      await bot.sendMessage(chatId, "❌ Invalid wallet. Paste a valid address.");
      return true;
    }
    draft.target_wallet = text;
    await UiStateService.set(username, { ...ui, context: { step: "CONFIRM", draft } });

    const confirmText = `✅ Wallet saved: \`${text}\`\n\nTap confirm to add.`;
    const keyboard = buildKeyboard([[actionButton("✅ Confirm", "copy_confirm"), actionButton("❌ Cancel", "copy_cancel")]]);
    await bot.sendMessage(chatId, confirmText, { parse_mode: "Markdown", reply_markup: keyboard });
    return true;
  }

  return true;
};
