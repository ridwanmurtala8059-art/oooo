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
export interface ICopyTrade {
    username: string;
    target_wallet: string;
    is_active: boolean;
    is_paused?: boolean;
    default_copy_amount_sol?: number;
    max_position_sol?: number;
    last_seen_signature?: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const CopyTradeModel: mongoose.Model<ICopyTrade, {}, {}, {}, mongoose.Document<unknown, {}, ICopyTrade> & ICopyTrade & {
    _id: mongoose.Types.ObjectId;
}, any>;
//# sourceMappingURL=copy.trade.model.d.ts.map