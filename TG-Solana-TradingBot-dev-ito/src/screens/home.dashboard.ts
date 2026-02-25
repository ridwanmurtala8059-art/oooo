import TelegramBot, { InlineKeyboardMarkup } from "node-telegram-bot-api";
import { buildKeyboard, actionButton } from "./ui.helpers";
import { PublicKey } from "@solana/web3.js";
import { UserService } from "../services/user.service";
import { connection } from "../config";
import { fromWeiToValue } from "../utils";
import { PositionPnlService } from "../services/position.pnl.service";

export type ScreenId =
  | "HOME_DASHBOARD"
  | "BUY_ENTER_TOKEN"
  | "BUY_TOKEN_OVERVIEW"
  | "BUY_CONFIRM"
  | "SELL_SELECT_TOKEN"
  | "SELL_TOKEN_OVERVIEW"
  | "SELL_CONFIRM"
  | "POSITIONS"
  | "POSITION_DETAIL"
  | "WATCHLIST"
  | "LIMIT_ORDERS"
  | "DCA_ORDERS"
  | "COPY_TRADE"
  | "SNIPER"
  | "SETTINGS"
  | "WALLETS"
  | "WITHDRAW"
  | "REFERRAL"
  | "LEADERBOARD"
  | "HELP";

export const SCREEN_ROUTE_COMMAND = "screen_route";

export const screenRouteCb = (screen_id: ScreenId, action: string = "OPEN", extra: any = {}) => {
  const obj = { command: SCREEN_ROUTE_COMMAND, screen_id, action, ...extra } as any;
  const s = JSON.stringify(obj);
  // If small enough, return JSON (backwards compatibility)
  try {
    if (Buffer.byteLength(s, "utf8") <= 64) return s;
  } catch (e) {}

  // Compact representation: scr:SCREEN_ID:ACTION:key=val:key2=val2
  const parts: string[] = ["scr", String(screen_id), String(action)];
  Object.keys(extra || {}).forEach((k) => {
    const v = extra[k];
    parts.push(`${k}=${String(v)}`);
  });
  return parts.join(":");
};

const shortAddr = (addr: string, left = 4, right = 4) => {
  if (!addr) return "—";
  if (addr.length <= left + right + 3) return addr;
  return `${addr.slice(0, left)}...${addr.slice(-right)}`;
};

const formatUsd = (n: number) => {
  if (!Number.isFinite(n)) return "—";
  return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
};

const getSolUsd = async (): Promise<number> => {
  // Keep lightweight; other parts of the app already fetch SOL price in cron.
  // If that service is available, wire it in later. For now return 0.
  return 0;
};

export const getHomeDashboardText = async (chatId: number) => {
  const user = await UserService.findOne({ chat_id: String(chatId) });
  const wallet = user?.wallet_address ?? "";
  const username = user?.username ?? "";
  let sol = 0;
  try {
    if (wallet) {
      const lamports = await connection.getBalance(new PublicKey(wallet));
      sol = fromWeiToValue(lamports, 9); // Solana uses 9 decimals
    }
  } catch (e) {
    // ignore
  }
  const solUsd = await getSolUsd();
  const usd = solUsd > 0 ? sol * solUsd : 0;

  let summary: any = null;
  try {
    if (username) {
      summary = await PositionPnlService.getPortfolioSummary(username);
    }
  } catch (e) {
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

export const homeDashboardKeyboard = (): InlineKeyboardMarkup => {
  return buildKeyboard([
    [actionButton("📋 Copy Address", "wallet_copy")],
    [actionButton("🟢 Buy", "scr_buy"), actionButton("🔴 Sell", "scr_sell")],
    [actionButton("📊 Positions", "scr_pos"), actionButton("👀 Watchlist", "scr_watch")],
    [actionButton("📈 Limits", "scr_limit"), actionButton("🔄 DCA", "scr_dca")],
    [actionButton("🤖 Copy Trade", "scr_copy"), actionButton("🎯 Sniper", "scr_sniper")],
    [actionButton("💸 Withdraw", "scr_withdraw"), actionButton("👛 Wallets", "scr_wallets")],
    [actionButton("⚙️ Settings", "scr_settings"), actionButton("🏆 Leaderboard", "scr_leader")],
    [actionButton("👥 Referral", "scr_referral"), actionButton("❓ Help", "scr_help")],
    [actionButton("🔄 Refresh", "refresh")],
  ]);
};

export const renderHomeDashboard = async (
  bot: TelegramBot,
  chatId: number,
  messageId?: number
) => {
  const text = await getHomeDashboardText(chatId);
  const opts: any = {
    parse_mode: "Markdown",
    reply_markup: homeDashboardKeyboard(),
  };

  if (messageId) {
    await bot.editMessageText(text, { chat_id: chatId, message_id: messageId, ...opts });
    return;
  }
  await bot.sendMessage(chatId, text, opts);
};

const placeholderText = (title: string) => {
  return [
    `*${title}*`,
    "",
    "_This screen is wired in, logic will be implemented next (bit-by-bit)._",
  ].join("\n");
};

export const renderPlaceholderScreen = async (
  bot: TelegramBot,
  chatId: number,
  messageId: number,
  title: string
) => {
  const keyboard = buildKeyboard([
    [actionButton("📋 Copy Address", "wallet_copy")],
    [actionButton("⬅️ Back", "home_dashboard"), actionButton("🔄 Refresh", "refresh")],
  ]);

  await bot.editMessageText(placeholderText(title), {
    chat_id: chatId,
    message_id: messageId,
    parse_mode: "Markdown",
    reply_markup: keyboard,
  });
};

export const screenRouterHandler = async (
  bot: TelegramBot,
  callbackMessage: TelegramBot.Message,
  data: { screen_id: ScreenId; action?: string; [k: string]: any }
) => {
  const chatId = callbackMessage.chat.id;
  const messageId = callbackMessage.message_id;
  const username = callbackMessage.chat.username || "";

  // Buy flow handled in dedicated module
  if (
    data.screen_id === "BUY_ENTER_TOKEN" ||
    data.screen_id === "BUY_TOKEN_OVERVIEW" ||
    data.screen_id === "BUY_CONFIRM"
  ) {
    const { handleBuyCallbacks } = await import("./buy.flow");
    await handleBuyCallbacks(bot, callbackMessage, data);
    return;
  }


  // Sell flow handled in dedicated module
  if (
    data.screen_id === "SELL_SELECT_TOKEN" ||
    data.screen_id === "SELL_TOKEN_OVERVIEW" ||
    data.screen_id === "SELL_CONFIRM"
  ) {
    const { handleSellCallbacks } = await import("./sell.flow");
    await handleSellCallbacks(bot, callbackMessage, data as any);
    return;
  }


  // Settings flow handled in dedicated module
  if (data.screen_id === "SETTINGS") {
    const { handleSettingsCallbacks } = await import("./settings.flow");
    await handleSettingsCallbacks(bot, callbackMessage, data as any);
    return;
  }


  // Positions flow handled in dedicated module
  if (data.screen_id === "POSITIONS" || data.screen_id === "POSITION_DETAIL") {
    const { handlePositionsCallbacks } = await import("./positions.flow");
    await handlePositionsCallbacks(bot, callbackMessage, data as any);
    return;
  }

  // Wallets flow handled in dedicated module
  if (data.screen_id === "WALLETS") {
    const { handleWalletsCallbacks } = await import("./wallet.flow");
    await handleWalletsCallbacks(bot, callbackMessage, data as any);
    return;
  }

  // Withdraw flow handled in dedicated module
  if (data.screen_id === "WITHDRAW") {
    const { handleWithdrawCallbacks } = await import("./withdraw.flow");
    await handleWithdrawCallbacks(bot, callbackMessage, data as any);
    return;
  }

  // Referral flow handled in dedicated module
  if (data.screen_id === "REFERRAL") {
    const { handleReferralCallbacks } = await import("./referral.flow");
    await handleReferralCallbacks(bot, callbackMessage, data as any);
    return;
  }

  // Leaderboard flow handled in dedicated module (admin only)
  if (data.screen_id === "LEADERBOARD") {
    const { handleLeaderboardCallbacks } = await import("./leaderboard.flow");
    await handleLeaderboardCallbacks(bot, callbackMessage, data as any);
    return;
  }


  switch (data.screen_id as ScreenId) {
    case "HOME_DASHBOARD":
      await renderHomeDashboard(bot, chatId, messageId);
      return;

    case "POSITIONS":
      // handled above
      return;

    case "WATCHLIST":
      {
        const { renderWatchlistScreen } = await import("./watchlist.flow");
        await renderWatchlistScreen(bot, chatId, messageId, username);
      }
      return;

    case "BUY_ENTER_TOKEN":
      // handled above
      return;

    case "SELL_SELECT_TOKEN":
      {
        const { renderSellSelectToken } = await import("./sell.flow");
        await renderSellSelectToken(bot, chatId, messageId, username);
      }
      return;

    case "LIMIT_ORDERS":
      {
        const { renderLimitOrdersScreen } = await import("./limit.orders.flow");
        await renderLimitOrdersScreen(bot, chatId, messageId, username);
      }
      return;

    case "DCA_ORDERS":
      {
        const { renderDcaOrdersScreen } = await import("./dca.flow");
        await renderDcaOrdersScreen(bot, chatId, messageId, username);
      }
      return;

    case "COPY_TRADE":
      {
        const { renderCopyTradeScreen } = await import("./copytrade.flow");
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
          reply_markup: buildKeyboard([[actionButton("⬅️ Back", screenRouteCb("HOME_DASHBOARD"))]]),
        });
      }
      return;

    case "SETTINGS":
      {
        const { renderSettingsScreen } = await import("./settings.flow");
        await renderSettingsScreen(bot, chatId, messageId, username);
      }
      return;

    case "WALLETS":
      {
        const { renderWalletsScreen } = await import("./wallet.flow");
        await renderWalletsScreen(bot, chatId, messageId, username);
      }
      return;

    case "WITHDRAW":
      {
        const { renderWithdrawScreen } = await import("./withdraw.flow");
        await renderWithdrawScreen(bot, chatId, messageId, "ENTER_ADDRESS", {});
      }
      return;

    case "REFERRAL":
      {
        const { renderReferralScreen } = await import("./referral.flow");
        await renderReferralScreen(bot, chatId, messageId, username);
      }
      return;

    case "LEADERBOARD":
      {
        const { renderLeaderboardScreen } = await import("./leaderboard.flow");
        const fromId = (data as any).__from_id as number | undefined;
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
        
        const keyboard = buildKeyboard([[actionButton("⬅️ Back", screenRouteCb("HOME_DASHBOARD"))]]);

        await bot.editMessageText(helpText, {
          chat_id: chatId,
          message_id: messageId,
          parse_mode: "Markdown",
          reply_markup: keyboard,
        });
      }
      return;

    default:
      await renderHomeDashboard(bot, chatId, messageId);
      return;
  }
};
