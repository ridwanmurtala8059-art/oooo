/** @format */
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
/// <reference types="mongoose/types/inferschematype" />
import mongoose from "mongoose";
export declare const TradeTypeEnum: {
    NONE: number;
    BUY: number;
    SELL: number;
    SNIPE: number;
};
declare const _default: mongoose.Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    wallet_address: string;
    nonce: number;
    retired: boolean;
    mint: string;
    signature: string;
    trade_type: number;
    sol_amount: number;
    sol_price: number;
    spl_amount: number;
    spl_price: number;
    creation_time: number;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    wallet_address: string;
    nonce: number;
    retired: boolean;
    mint: string;
    signature: string;
    trade_type: number;
    sol_amount: number;
    sol_price: number;
    spl_amount: number;
    spl_price: number;
    creation_time: number;
}> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    wallet_address: string;
    nonce: number;
    retired: boolean;
    mint: string;
    signature: string;
    trade_type: number;
    sol_amount: number;
    sol_price: number;
    spl_amount: number;
    spl_price: number;
    creation_time: number;
} & {
    _id: mongoose.Types.ObjectId;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    wallet_address: string;
    nonce: number;
    retired: boolean;
    mint: string;
    signature: string;
    trade_type: number;
    sol_amount: number;
    sol_price: number;
    spl_amount: number;
    spl_price: number;
    creation_time: number;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    wallet_address: string;
    nonce: number;
    retired: boolean;
    mint: string;
    signature: string;
    trade_type: number;
    sol_amount: number;
    sol_price: number;
    spl_amount: number;
    spl_price: number;
    creation_time: number;
}>> & mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    wallet_address: string;
    nonce: number;
    retired: boolean;
    mint: string;
    signature: string;
    trade_type: number;
    sol_amount: number;
    sol_price: number;
    spl_amount: number;
    spl_price: number;
    creation_time: number;
}> & {
    _id: mongoose.Types.ObjectId;
}>>;
export default _default;
//# sourceMappingURL=trade.model.d.ts.map