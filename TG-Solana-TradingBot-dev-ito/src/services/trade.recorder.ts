
import TradeModel, { TradeTypeEnum } from "../models/trade.model";
import { StatsAggregator } from "./stats.aggregator";

// Creates a trade record exactly once per signature, then updates user stats.
// Best-effort: never throws outward.
export const TradeRecorder = {
  record: async (trade: any) => {
    try {
      if (!trade?.signature) return;

      const exists = await TradeModel.findOne({ signature: trade.signature }).lean();
      if (exists) return;

      const doc = await TradeModel.create(trade);
      try {
        await StatsAggregator.recordTrade(doc);
      } catch {}
      return doc;
    } catch {
      // ignore
    }
  },

  TradeTypeEnum,
};
