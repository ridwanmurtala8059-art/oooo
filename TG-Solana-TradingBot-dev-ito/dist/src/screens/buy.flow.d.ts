import TelegramBot from "node-telegram-bot-api";
export declare const renderBuyEnterToken: (bot: TelegramBot, chatId: number, messageId: number, username: string) => Promise<void>;
export declare const renderBuyTokenOverview: (bot: TelegramBot, chatId: number, messageId: number, username: string, mint: string, selectedAmount?: number) => Promise<void>;
export declare const handleBuyTokenInput: (bot: TelegramBot, msg: TelegramBot.Message) => Promise<boolean>;
export declare const renderBuyConfirm: (bot: TelegramBot, chatId: number, messageId: number, username: string, mint: string, amount: number) => Promise<void>;
export declare const handleBuyCallbacks: (bot: TelegramBot, callbackMessage: TelegramBot.Message, data: any) => Promise<void>;
//# sourceMappingURL=buy.flow.d.ts.map