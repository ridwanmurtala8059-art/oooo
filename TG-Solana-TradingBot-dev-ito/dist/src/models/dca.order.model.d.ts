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
export type DcaSide = "BUY" | "SELL";
export interface IDcaOrder {
    username: string;
    side: DcaSide;
    token_mint: string;
    amount_per_order_sol: number;
    total_budget_sol?: number;
    percent_per_slice?: number;
    interval_min: number;
    max_orders?: number;
    executed_orders?: number;
    spent_so_far_sol?: number;
    slippage_bps?: number;
    priority_mode?: "FAST" | "TURBO" | "ULTRA" | "CUSTOM";
    shield_enabled?: boolean;
    status?: "active" | "paused" | "completed" | "canceled" | "failed";
    consecutive_failures?: number;
    is_active: boolean;
    is_paused?: boolean;
    next_run_at?: number;
    last_run_at?: number;
    runs?: number;
    last_error?: string;
    executing?: boolean;
    exec_nonce?: string;
    exec_started_at?: number;
    createdAt: Date;
    updatedAt: Date;
}
export declare const DcaOrderModel: mongoose.Model<IDcaOrder, {}, {}, {}, mongoose.Document<unknown, {}, IDcaOrder> & IDcaOrder & {
    _id: mongoose.Types.ObjectId;
}, any>;
//# sourceMappingURL=dca.order.model.d.ts.map