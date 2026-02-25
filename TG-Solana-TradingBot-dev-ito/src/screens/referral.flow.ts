import TelegramBot, { InlineKeyboardMarkup } from "node-telegram-bot-api";
import { ScreenId, screenRouteCb } from "./home.dashboard";
import { buildKeyboard, actionButton, separatorLine } from "./ui.helpers";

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

import { UserService } from "../services/user.service";
import { TokenService } from "../services/token.metadata";

const buildReferralLink = (botUsername: string, code: string) => {
  return `https://t.me/${botUsername}?start=${code}`;
};

export const renderReferralScreen = async (
  bot: TelegramBot,
  chatId: number,
  messageId: number,
  botUsername: string = "",
  stats: { referredUsers?: number; totalVolumeUsd?: number; totalEarnedUsd?: number; referralEarnedSol?: number; cashbackEarnedSol?: number; code?: string } = {}
) => {
  const {
    referredUsers = 0,
    totalVolumeUsd = 0,
    totalEarnedUsd = 0,
    referralEarnedSol = 0,
    cashbackEarnedSol = 0,
    code = "CODE",
  } = stats;

  const text = [
    "👥 *Referral Program*",
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
    "",
    "*🔗 Your Referral Link:*",
    "`" + buildReferralLink(botUsername, code) + "`",
    "",
    "*💡 Your Unique Code:*",
    "`" + code + "`",
    "",
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
    "*📊 Your Stats*",
    "",
    `👤 *Referred Users:* ${referredUsers}`,
    `📈 *Total Volume:* $${totalVolumeUsd.toLocaleString()}`,
    "",
    `💰 *Total Earnings:*`,
    `   👥 Referral: ${referralEarnedSol.toFixed(4)} SOL`,
    `   🔥 Cashback: ${cashbackEarnedSol.toFixed(4)} SOL`,
    `   📊 Total: ${(referralEarnedSol + cashbackEarnedSol).toFixed(4)} SOL`,
    "",
    "_No minimum for withdrawal_",
  ].join("\n");

  const keyboard = buildKeyboard([
    [actionButton("💸 Withdraw Rewards", screenRouteCb("REFERRAL", "WITHDRAW_REWARDS"))],
    [actionButton("🔙 Back", screenRouteCb("HOME_DASHBOARD")), actionButton("🔄 Refresh", screenRouteCb("REFERRAL", "REFRESH"))],
  ]);

  await editOrSend(bot, chatId, messageId, text, keyboard);
};

export const handleReferralCallbacks = async (
  bot: TelegramBot,
  callbackMessage: TelegramBot.Message,
  data: { screen_id: ScreenId; action?: string; [k: string]: any }
) => {
  const chatId = callbackMessage.chat.id;
  const messageId = callbackMessage.message_id;
  const action = (data.action || "OPEN").toUpperCase();

  // fetch minimal referral code (already stored in DB as 'referral_code' in this repo)
  const user = await UserService.findOne({ chat_id: String(chatId) });
  const code = user?.referrer_code || "CODE";

  // best-effort bot username; Telegram doesn't provide it via node-telegram-bot-api without getMe()
  let botUsername = process.env.BOT_USERNAME || "CoinHunterBot";
  if (!process.env.BOT_USERNAME) {
    try {
      const me = await bot.getMe();
      botUsername = me.username || botUsername;
    } catch (e) {
      console.warn('Failed to fetch bot username from Telegram:', e);
    }
  }

  if (action === "OPEN" || action === "REFRESH") {
    // Build real stats from Mongo user document
    const referredUsers = Number(user?.referral_count || 0);

    // total volume in USD (cached by StatsAggregator)
    const totalVolumeUsd = Number(user?.total_volume_usd || 0);

    const referralEarnedSol = Number(user?.referral_earnings_sol || 0);
    const cashbackEarnedSol = Number(user?.cashback_earnings_sol || 0);

    // Convert earned SOL -> USD best-effort
    let solPrice = 0;
    try {
      solPrice = await TokenService.getSOLPrice();
    } catch (e) {}
    const totalEarnedUsd = (referralEarnedSol + cashbackEarnedSol) * (solPrice || 0);

    await renderReferralScreen(bot, chatId, messageId, botUsername, {
      code,
      referredUsers,
      totalVolumeUsd,
      totalEarnedUsd,
      referralEarnedSol,
      cashbackEarnedSol,
    });
    return;
  }

  if (action === "WITHDRAW_REWARDS") {
    // route to Withdraw screen (Coin Hunter withdraw flow)
    await editOrSend(bot, chatId, messageId, ["👥 *Referral Program*", "", "Redirecting to *Withdraw*…"].join("\n"), buildKeyboard([[actionButton("Continue ➜", screenRouteCb("WITHDRAW", "OPEN"))]]));
    return;
  }

  await renderReferralScreen(bot, chatId, messageId, botUsername, { code, referredUsers: Number(user?.referral_count || 0), totalVolumeUsd: Number(user?.total_volume_usd || 0), totalEarnedUsd: (Number(user?.referral_earnings_sol || 0) + Number(user?.cashback_earnings_sol || 0)) * 0, referralEarnedSol: Number(user?.referral_earnings_sol || 0), cashbackEarnedSol: Number(user?.cashback_earnings_sol || 0) });
};
