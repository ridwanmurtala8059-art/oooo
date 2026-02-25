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
declare const _default: mongoose.Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    chat_id: number;
    wallet_address: string;
    mint: string;
    sol_amount: number;
    spl_amount: number;
    creation_time: number;
    msg_id: number;
    parent_msgid: number;
    extra_key: string;
    extra_id?: number | null | undefined;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    chat_id: number;
    wallet_address: string;
    mint: string;
    sol_amount: number;
    spl_amount: number;
    creation_time: number;
    msg_id: number;
    parent_msgid: number;
    extra_key: string;
    extra_id?: number | null | undefined;
}> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    chat_id: number;
    wallet_address: string;
    mint: string;
    sol_amount: number;
    spl_amount: number;
    creation_time: number;
    msg_id: number;
    parent_msgid: number;
    extra_key: string;
    extra_id?: number | null | undefined;
} & {
    _id: mongoose.Types.ObjectId;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    chat_id: number;
    wallet_address: string;
    mint: string;
    sol_amount: number;
    spl_amount: number;
    creation_time: number;
    msg_id: number;
    parent_msgid: number;
    extra_key: string;
    extra_id?: number | null | undefined;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    chat_id: number;
    wallet_address: string;
    mint: string;
    sol_amount: number;
    spl_amount: number;
    creation_time: number;
    msg_id: number;
    parent_msgid: number;
    extra_key: string;
    extra_id?: number | null | undefined;
}>> & mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    username: string;
    chat_id: number;
    wallet_address: string;
    mint: string;
    sol_amount: number;
    spl_amount: number;
    creation_time: number;
    msg_id: number;
    parent_msgid: number;
    extra_key: string;
    extra_id?: number | null | undefined;
}> & {
    _id: mongoose.Types.ObjectId;
}>>;
export default _default;
//# sourceMappingURL=msglog.model.d.ts.map