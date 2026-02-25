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
export declare const WatchlistService: {
    add(username: string, mint: string): Promise<import("mongoose").UpdateWriteOpResult>;
    remove(username: string, mint: string): Promise<import("mongodb").DeleteResult>;
    get(username: string): Promise<(import("mongoose").FlattenMaps<import("../models/watchlist.model").Watchlist> & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    setPriceAlert(username: string, mint: string, price: number): Promise<import("mongoose").UpdateWriteOpResult>;
    setMcAlert(username: string, mint: string, mc: number): Promise<import("mongoose").UpdateWriteOpResult>;
};
//# sourceMappingURL=watchlist.service.d.ts.map