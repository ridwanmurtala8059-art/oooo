import TelegramBot from "node-telegram-bot-api";
export declare const closeReplyMarkup: TelegramBot.SendMessageOptions;
export declare const closeInlinekeyboardOpts: {
    text: string;
    callback_data: string;
};
export declare const sendNoneUserNotification: (bot: TelegramBot, msg: TelegramBot.Message) => Promise<void>;
export declare const sendNoneExistTokenNotification: (bot: TelegramBot, msg: TelegramBot.Message) => Promise<void>;
export declare const sendInsufficientNotification: (bot: TelegramBot, msg: TelegramBot.Message) => Promise<void>;
export declare const sendUsernameRequiredNotification: (bot: TelegramBot, msg: TelegramBot.Message) => Promise<void>;
export declare const deleteDelayMessage: (bot: TelegramBot, chat_id: number, message_id: number, delay: number) => void;
//# sourceMappingURL=common.screen.d.ts.map