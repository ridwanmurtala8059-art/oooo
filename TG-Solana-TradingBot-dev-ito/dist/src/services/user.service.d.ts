/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose" />
/// <reference types="mongoose/types/inferschematype" />
export declare const UserService: {
    create: (props: any) => Promise<import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    findById: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findLastOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    find: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    } & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    findAndSort: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    } & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    updateOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findAndUpdateOne: (filter: any, props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    updateMany: (filter: any, props: any) => Promise<import("mongoose").UpdateWriteOpResult>;
    deleteOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        username: string;
        chat_id: string;
        first_name: string;
        last_name: string;
        private_key: string;
        wallet_address: string;
        preset_setting: any[];
        nonce: number;
        retired: boolean;
        is_vip: boolean;
        referrer_code: string;
        referrer_wallet: string;
        referral_code: string;
        referral_date: string;
        schedule: string;
        burn_fee: boolean;
        auto_buy: boolean;
        auto_buy_amount: string;
        auto_sell_amount: string;
        total_trades: number;
        total_volume_usd: number;
        total_buy_usd: number;
        total_sell_usd: number;
        cached_roi_pct: number;
        referral_count: number;
        referral_txns: number;
        referral_earnings_sol: number;
        cashback_earnings_sol: number;
        last_trade_at: number;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    extractUniqueCode: (text: string) => string | null;
    extractPNLdata: (text: string) => any;
};
//# sourceMappingURL=user.service.d.ts.map