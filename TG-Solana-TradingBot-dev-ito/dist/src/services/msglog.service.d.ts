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
export declare const MsgLogService: {
    create: (props: any) => Promise<import("mongoose").Document<unknown, {}, {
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
        _id: import("mongoose").Types.ObjectId;
    }>;
    findById: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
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
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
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
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findLastOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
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
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    find: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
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
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    updateOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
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
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findOneAndUpdate: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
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
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    upsertByUsernameMsgId: (username: string, msg_id: number, data: any) => Promise<import("mongoose").Document<unknown, {}, {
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
        _id: import("mongoose").Types.ObjectId;
    }>;
    deleteOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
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
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
};
//# sourceMappingURL=msglog.service.d.ts.map