import TelegramBot from "node-telegram-bot-api";
import { ScreenId } from "./home.dashboard";
type LbView = "VOLUME" | "ROI" | "REFERRAL";
export declare const renderLeaderboardScreen: (bot: TelegramBot, chatId: number, messageId: number, fromId: number | undefined, view?: LbView, page?: number) => Promise<void>;
export declare const handleLeaderboardCallbacks: (bot: TelegramBot, callbackMessage: TelegramBot.Message, data: {
    [k: string]: any;
    screen_id: ScreenId;
    action?: string | undefined;
}) => Promise<void>;
export {};
//# sourceMappingURL=leaderboard.flow.d.ts.map