import TelegramBot from "node-telegram-bot-api";
import { ScreenId } from "./home.dashboard";
export declare const renderSellSelectToken: (bot: TelegramBot, chatId: number, messageId: number, username: string) => Promise<void>;
export declare const renderSellTokenOverview: (bot: TelegramBot, chatId: number, messageId: number, username: string, mint: string) => Promise<void>;
export declare const renderSellConfirm: (bot: TelegramBot, chatId: number, messageId: number, username: string, mint: string) => Promise<void>;
export declare const handleSellCallbacks: (bot: TelegramBot, callbackMessage: TelegramBot.Message, data: {
    [k: string]: any;
    screen_id: ScreenId;
    action?: string | undefined;
}) => Promise<void>;
export declare const handleSellPercentInput: (bot: TelegramBot, msg: TelegramBot.Message) => Promise<boolean>;
//# sourceMappingURL=sell.flow.d.ts.map