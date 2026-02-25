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
export declare const ReferralChannelController: {
    create: (creator: string, channel_name: string, chat_id: string, referral_code: string) => Promise<void>;
    findById: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findLastOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    find: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    } & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    updateOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    deleteOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        chat_id: string;
        referral_code: string;
        channel_name: string;
        creator: string;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
};
//# sourceMappingURL=referral.channel.d.ts.map