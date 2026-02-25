import TelegramBot, { InlineKeyboardMarkup } from "node-telegram-bot-api";
import { PublicKey } from "@solana/web3.js";

import { ScreenId, screenRouteCb } from "./home.dashboard";
import { buildKeyboard, actionButton, separatorLine } from "./ui.helpers";
import { UiStateService } from "../services/ui.state.service";
import { UserService } from "../services/user.service";
import { connection } from "../config";
import { fromWeiToValue, formatKMB, formatPrice, isValidWalletAddress } from "../utils";
import { TokenService } from "../services/token.metadata";
import { GasFeeEnum, UserTradeSettingService } from "../services/user.trade.setting.service";
import { MsgLogService } from "../services/msglog.service";
import { buyCustomAmountScreenHandler, buyHandler } from "./trade.screen";

const BUY_AMOUNT_PRESETS = [0.5, 1, 3, 5, 10];
const SLIPPAGE_PRESETS = [10, 15, 20, 25, 35];

const gasToModeLabel = (gas: GasFeeEnum) => {
  switch (gas) {
    case GasFeeEnum.LOW:
      return "Fast";
    case GasFeeEnum.MEDIUM:
      return "Turbo";
    case GasFeeEnum.HIGH:
      return "Ultra";
    case GasFeeEnum.CUSTOM:
      return "Custom";
    default:
      return "Fast";
  }
};

export const renderBuyEnterToken = async (
  bot: TelegramBot,
  chatId: number,
  messageId: number,
  username: string
) => {
  await UiStateService.set(username, {
    screen_id: "BUY_ENTER_TOKEN",
    chat_id: chatId,
    message_id: messageId,
    context: { awaiting_token: true },
  });

  const text = [
    "*🟢 Buy*",
    separatorLine(),
    "",
    "Paste token address (mint) or symbol:",
    "",
    "_Tip: paste a Solana mint like `So111...`_",
  ].join("\n");

  const keyboard = buildKeyboard([[actionButton("⬅️ Back", screenRouteCb("HOME_DASHBOARD")), actionButton("🔄 Refresh", screenRouteCb("BUY_ENTER_TOKEN", "REFRESH"))]]);

  await bot.editMessageText(text, {
    chat_id: chatId,
    message_id: messageId,
    parse_mode: "Markdown",
    reply_markup: keyboard,
  });
};

const buildBuyOverviewKeyboard = async (username: string, mint: string, selectedAmount?: number) => {
  const sl = await UserTradeSettingService.getSlippage(username);
  const gas = await UserTradeSettingService.getGas(username);
  const modeLabel = gasToModeLabel(gas.gas);

  const amountRows: any[] = [
    [actionButton("0.5 SOL", screenRouteCb("BUY_TOKEN_OVERVIEW", "SET_AMOUNT", { mint, amount: 0.5 })), actionButton("1 SOL", screenRouteCb("BUY_TOKEN_OVERVIEW", "SET_AMOUNT", { mint, amount: 1 })), actionButton("3 SOL", screenRouteCb("BUY_TOKEN_OVERVIEW", "SET_AMOUNT", { mint, amount: 3 }))],
    [actionButton("5 SOL", screenRouteCb("BUY_TOKEN_OVERVIEW", "SET_AMOUNT", { mint, amount: 5 })), actionButton("10 SOL", screenRouteCb("BUY_TOKEN_OVERVIEW", "SET_AMOUNT", { mint, amount: 10 })), actionButton("✏️ Custom", screenRouteCb("BUY_TOKEN_OVERVIEW", "CUSTOM_AMOUNT", { mint }))],
  ];

  const buyNowBtn = selectedAmount
    ? actionButton("🟢 Buy Now", screenRouteCb("BUY_CONFIRM", "OPEN", { mint, amount: selectedAmount }))
    : actionButton("🟢 Buy Now", screenRouteCb("BUY_ENTER_TOKEN", "OPEN", { mint }));

  const rows: any[] = [];
  rows.push(...amountRows);
  rows.push([actionButton(`⚙ Slippage: ${sl.slippage}%`, screenRouteCb("BUY_TOKEN_OVERVIEW", "TOGGLE_SLIPPAGE", { mint }))]);
  rows.push([actionButton(`⚡ Mode: ${modeLabel}`, screenRouteCb("BUY_TOKEN_OVERVIEW", "TOGGLE_MODE", { mint })), actionButton("🛡 Shield", screenRouteCb("BUY_TOKEN_OVERVIEW", "TOGGLE_SHIELD", { mint }))]);
  rows.push([buyNowBtn]);
  rows.push([actionButton("⬅️ Back", screenRouteCb("BUY_ENTER_TOKEN")), actionButton("🔄 Refresh", screenRouteCb("BUY_TOKEN_OVERVIEW", "REFRESH", { mint }))]);

  return buildKeyboard(rows);
};

export const renderBuyTokenOverview = async (
  bot: TelegramBot,
  chatId: number,
  messageId: number,
  username: string,
  mint: string,
  selectedAmount?: number
) => {
  const user = await UserService.findOne({ username });
  const wallet = user?.wallet_address ?? "";

  // Basic token overview (Birdeye)
  const overview = await TokenService.getTokenOverview(mint);
  if (!overview) {
    const text = ["*🟢 Buy*", separatorLine(), "", "❌ Token not found or unsupported.", "", "Paste a valid Solana mint address."].join("\n");
    await bot.editMessageText(text, { chat_id: chatId, message_id: messageId, parse_mode: "Markdown", reply_markup: buildKeyboard([[actionButton("⬅️ Back", screenRouteCb("BUY_ENTER_TOKEN")), actionButton("🔄 Refresh", screenRouteCb("BUY_ENTER_TOKEN", "REFRESH"))]]) });
    return;
  }

  // Save state so message input/callbacks know what we're viewing
  await UiStateService.set(username, {
    screen_id: "BUY_TOKEN_OVERVIEW" as ScreenId,
    chat_id: chatId,
    message_id: messageId,
    context: { mint, selectedAmount },
  });

  // Update msglog used by existing buyHandler/custom amount flow
  let solBal = 0;
  try {
    if (wallet) {
      const lamports = await connection.getBalance(new PublicKey(wallet));
      solBal = fromWeiToValue(lamports, 9);
    }
  } catch {
    // ignore
  }
  await MsgLogService.upsertByUsernameMsgId(username, messageId, {
    mint,
    wallet_address: wallet,
    chat_id: chatId,
    sol_amount: solBal,
  });

  const symbol = overview.symbol ?? overview.name ?? "TOKEN";
  const price = overview.price ?? 0;
  const liq = (overview as any).liquidity ?? (overview as any).liquidityUsd ?? 0;
  const mcap = (overview as any).mc ?? (overview as any).market_cap ?? (overview as any).marketCap ?? 0;

  const text = [
    "*🟢 Buy*",
    "",
    `🪙 Token: *${symbol}*`,
    `💵 Price: *$${formatPrice(Number(price))}*`,
    `💧 Liquidity: *$${formatKMB(Number(liq))}*`,
    `📊 Market Cap: *$${formatKMB(Number(mcap))}*`,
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

export const handleBuyTokenInput = async (bot: TelegramBot, msg: TelegramBot.Message) => {
  const username = msg.chat.username;
  if (!username) return false;

  const state = await UiStateService.get(username);
  if (!state || state.screen_id !== "BUY_ENTER_TOKEN" || !state.context?.awaiting_token) return false;

  const input = (msg.text || "").trim();
  const chatId = state.chat_id;
  const messageId = state.message_id;

  if (!input) return true;

  if (!isValidWalletAddress(input)) {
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
      reply_markup: buildKeyboard([[actionButton("⬅️ Back", screenRouteCb("HOME_DASHBOARD")), actionButton("🔄 Refresh", screenRouteCb("BUY_ENTER_TOKEN", "REFRESH"))]]),
    });
    return true;
  }

  await renderBuyTokenOverview(bot, chatId, messageId, username, input);
  return true;
};

export const renderBuyConfirm = async (
  bot: TelegramBot,
  chatId: number,
  messageId: number,
  username: string,
  mint: string,
  amount: number
) => {
  await UiStateService.set(username, {
    screen_id: "BUY_CONFIRM" as ScreenId,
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
    [actionButton("✅ Confirm", screenRouteCb("BUY_CONFIRM", "CONFIRM", { mint, amount })), actionButton("❌ Cancel", screenRouteCb("BUY_TOKEN_OVERVIEW", "OPEN", { mint }))],
    [actionButton("⬅️ Back", screenRouteCb("BUY_TOKEN_OVERVIEW", "OPEN", { mint })), actionButton("🔄 Refresh", screenRouteCb("BUY_CONFIRM", "REFRESH", { mint, amount }))],
  ];

  await bot.editMessageText(text, { chat_id: chatId, message_id: messageId, parse_mode: "Markdown", reply_markup: buildKeyboard(rows) });

  // Ensure msglog exists for this message so buyHandler can read mint
  const user = await UserService.findOne({ username });
  const wallet = user?.wallet_address ?? "";
  let solBal = 0;
  try {
    if (wallet) {
      const lamports = await connection.getBalance(new PublicKey(wallet));
      solBal = fromWeiToValue(lamports, 9);
    }
  } catch {}
  await MsgLogService.upsertByUsernameMsgId(username, messageId, {
    mint,
    wallet_address: wallet,
    chat_id: chatId,
    sol_amount: solBal,
  });
};

export const handleBuyCallbacks = async (
  bot: TelegramBot,
  callbackMessage: TelegramBot.Message,
  data: any
) => {
  const chatId = callbackMessage.chat.id;
  const messageId = callbackMessage.message_id;
  const username = callbackMessage.chat.username;
  if (!username) return;

  const action = data.action || "OPEN";

  if (data.screen_id === "BUY_ENTER_TOKEN") {
    await renderBuyEnterToken(bot, chatId, messageId, username);
    return;
  }

  if (data.screen_id === "BUY_TOKEN_OVERVIEW") {
    const mint = data.mint || (await UiStateService.get(username))?.context?.mint;
    if (!mint) {
      await renderBuyEnterToken(bot, chatId, messageId, username);
      return;
    }

    if (action === "SET_AMOUNT") {
      const amount = Number(data.amount);
      await renderBuyTokenOverview(bot, chatId, messageId, username, mint, amount);
      return;
    }

    if (action === "CUSTOM_AMOUNT") {
      // Reuse existing flow (force-reply) to keep business logic intact.
      await buyCustomAmountScreenHandler(bot, callbackMessage);
      return;
    }

    if (action === "TOGGLE_SLIPPAGE") {
      const cur = await UserTradeSettingService.getSlippage(username);
      const next = SLIPPAGE_PRESETS[(SLIPPAGE_PRESETS.indexOf(cur.slippage) + 1) % SLIPPAGE_PRESETS.length] || 20;
      await UserTradeSettingService.setSlippage(username, { slippage: next, slippagebps: next * 100 });
      const st = await UiStateService.get(username);
      const selectedAmount = st?.context?.selectedAmount;
      await renderBuyTokenOverview(bot, chatId, messageId, username, mint, selectedAmount);
      return;
    }

    if (action === "TOGGLE_MODE") {
      const cur = await UserTradeSettingService.getGas(username);
      const next = UserTradeSettingService.getNextGasFeeOption(cur.gas);
      await UserTradeSettingService.setGas(username, { gas: next, value: cur.value });
      const st = await UiStateService.get(username);
      const selectedAmount = st?.context?.selectedAmount;
      await renderBuyTokenOverview(bot, chatId, messageId, username, mint, selectedAmount);
      return;
    }

    // Shield toggle is UI-only for now (real MEV routing can be wired later)
    if (action === "TOGGLE_SHIELD") {
      const st = await UiStateService.get(username);
      const enabled = Boolean(st?.context?.shield);
      await UiStateService.set(username, {
        screen_id: "BUY_TOKEN_OVERVIEW",
        chat_id: chatId,
        message_id: messageId,
        context: { ...(st?.context || {}), mint, shield: !enabled },
      });
      const selectedAmount = st?.context?.selectedAmount;
      await renderBuyTokenOverview(bot, chatId, messageId, username, mint, selectedAmount);
      return;
    }

    // OPEN/REFRESH
    const st = await UiStateService.get(username);
    const selectedAmount = st?.context?.selectedAmount;
    await renderBuyTokenOverview(bot, chatId, messageId, username, mint, selectedAmount);
    return;
  }

  if (data.screen_id === "BUY_CONFIRM") {
    const mint = data.mint;
    const amount = Number(data.amount);
    if (!mint || !amount) {
      await renderBuyEnterToken(bot, chatId, messageId, username);
      return;
    }
    if (action === "CONFIRM") {
      // Execute using existing buyHandler for correctness
      await buyHandler(bot, callbackMessage, amount);
      return;
    }
    await renderBuyConfirm(bot, chatId, messageId, username, mint, amount);
    return;
  }
};
