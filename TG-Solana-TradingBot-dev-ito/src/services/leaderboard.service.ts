// MongoDB Leaderboard Service (Fast)
// Reads User stats maintained by StatsAggregator.

import { UserSchema } from "../models";

export type LeaderboardRow = {
  username: string;
  roiPct: number;
  totalTrades: number;
  totalVolumeUsd: number;
  referralCount?: number;
};

const safe = (v: any) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

export const getRoiLeaderboard = async (page = 0, limit = 5): Promise<LeaderboardRow[]> => {
  const skip = page * limit;
  const rows = await UserSchema.aggregate([
    { $match: { retired: false } },
    {
      $addFields: {
        roiPct: {
          $cond: [
            { $gt: ["$total_buy_usd", 0] },
            { $multiply: [{ $divide: [{ $subtract: ["$total_sell_usd", "$total_buy_usd"] }, "$total_buy_usd"] }, 100] },
            0
          ]
        }
      }
    },
    { $sort: { roiPct: -1, total_volume_usd: -1 } },
    { $skip: skip },
    { $limit: limit },
    {
      $project: {
        _id: 0,
        username: 1,
        roiPct: 1,
        totalTrades: "$total_trades",
        totalVolumeUsd: "$total_volume_usd",
        referralCount: "$referral_count"
      }
    }
  ]);
  return rows.map((r: any) => ({
    username: r.username || "",
    roiPct: safe(r.roiPct),
    totalTrades: safe(r.totalTrades),
    totalVolumeUsd: safe(r.totalVolumeUsd),
    referralCount: safe(r.referralCount),
  }));
};

export const getVolumeLeaderboard = async (page = 0, limit = 5): Promise<LeaderboardRow[]> => {
  const skip = page * limit;
  const rows = await UserSchema.find({ retired: false })
    .sort({ total_volume_usd: -1, total_trades: -1 })
    .skip(skip)
    .limit(limit)
    .select({ _id: 0, username: 1, total_volume_usd: 1, total_trades: 1, referral_count: 1, total_buy_usd: 1, total_sell_usd: 1 })
    .lean();

  return rows.map((u: any) => {
    const buy = safe(u.total_buy_usd);
    const sell = safe(u.total_sell_usd);
    const roi = buy > 0 ? ((sell - buy) / buy) * 100 : 0;
    return {
      username: u.username || "",
      roiPct: roi,
      totalTrades: safe(u.total_trades),
      totalVolumeUsd: safe(u.total_volume_usd),
      referralCount: safe(u.referral_count),
    };
  });
};

export const getReferralLeaderboard = async (page = 0, limit = 5): Promise<LeaderboardRow[]> => {
  const skip = page * limit;
  const rows = await UserSchema.find({ retired: false })
    .sort({ referral_count: -1, referral_txns: -1 })
    .skip(skip)
    .limit(limit)
    .select({ _id: 0, username: 1, referral_count: 1, total_trades: 1, total_volume_usd: 1, total_buy_usd: 1, total_sell_usd: 1 })
    .lean();

  return rows.map((u: any) => {
    const buy = safe(u.total_buy_usd);
    const sell = safe(u.total_sell_usd);
    const roi = buy > 0 ? ((sell - buy) / buy) * 100 : 0;
    return {
      username: u.username || "",
      roiPct: roi,
      totalTrades: safe(u.total_trades),
      totalVolumeUsd: safe(u.total_volume_usd),
      referralCount: safe(u.referral_count),
    };
  });
};

export const getLeaderboardUserCount = async (): Promise<number> => {
  try {
    return await UserSchema.countDocuments({ retired: false });
  } catch (e) {
    console.log('getLeaderboardUserCount failed');
    return 0;
  }
};
