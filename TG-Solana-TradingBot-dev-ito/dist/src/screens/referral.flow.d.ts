import TelegramBot from "node-telegram-bot-api";
import { ScreenId } from "./home.dashboard";
export declare const renderReferralScreen: (bot: TelegramBot, chatId: number, messageId: number, botUsername?: string, stats?: {
    referredUsers?: number;
    totalVolumeUsd?: number;
    totalEarnedUsd?: number;
    referralEarnedSol?: number;
    cashbackEarnedSol?: number;
    code?: string;
}) => Promise<void>;
export declare const handleReferralCallbacks: (bot: TelegramBot, callbackMessage: TelegramBot.Message, data: {
    [k: string]: any;
    screen_id: ScreenId;
    action?: string | undefined;
}) => Promise<void>;
//# sourceMappingURL=referral.flow.d.ts.map