import TelegramBot from "node-telegram-bot-api";
import { ScreenId } from "./home.dashboard";
export declare const renderWalletDeleteSelection: (bot: TelegramBot, chatId: number, messageId: number, username: string) => Promise<void>;
export declare const renderWalletsScreen: (bot: TelegramBot, chatId: number, messageId: number, username: string) => Promise<void>;
export declare const handleWalletsCallbacks: (bot: TelegramBot, callbackMessage: TelegramBot.Message, data: {
    [k: string]: any;
    screen_id: ScreenId;
    action?: string | undefined;
}) => Promise<void>;
//# sourceMappingURL=wallet.flow.d.ts.map