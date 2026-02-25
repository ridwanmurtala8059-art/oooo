import mongoose, { Schema } from "mongoose";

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

const CopyTradeSchema = new Schema<ICopyTrade>(
  {
    username: { type: String, required: true, index: true },
    target_wallet: { type: String, required: true, index: true },
    is_active: { type: Boolean, default: true },
    is_paused: { type: Boolean, default: false },
    default_copy_amount_sol: { type: Number, default: 0.5 },
    max_position_sol: { type: Number, default: 2 },
    last_seen_signature: { type: String, default: "" },
  },
  { timestamps: true }
);

export const CopyTradeModel =
  (mongoose.models.CopyTrade as mongoose.Model<ICopyTrade>) ||
  mongoose.model<ICopyTrade>("CopyTrade", CopyTradeSchema);
