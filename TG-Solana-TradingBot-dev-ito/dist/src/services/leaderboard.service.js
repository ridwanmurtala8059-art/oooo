"use strict";
// MongoDB Leaderboard Service (Fast)
// Reads User stats maintained by StatsAggregator.
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLeaderboardUserCount = exports.getReferralLeaderboard = exports.getVolumeLeaderboard = exports.getRoiLeaderboard = void 0;
const models_1 = require("../models");
const safe = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
};
const getRoiLeaderboard = async (page = 0, limit = 5) => {
    const skip = page * limit;
    const rows = await models_1.UserSchema.aggregate([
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
    return rows.map((r) => ({
        username: r.username || "",
        roiPct: safe(r.roiPct),
        totalTrades: safe(r.totalTrades),
        totalVolumeUsd: safe(r.totalVolumeUsd),
        referralCount: safe(r.referralCount),
    }));
};
exports.getRoiLeaderboard = getRoiLeaderboard;
const getVolumeLeaderboard = async (page = 0, limit = 5) => {
    const skip = page * limit;
    const rows = await models_1.UserSchema.find({ retired: false })
        .sort({ total_volume_usd: -1, total_trades: -1 })
        .skip(skip)
        .limit(limit)
        .select({ _id: 0, username: 1, total_volume_usd: 1, total_trades: 1, referral_count: 1, total_buy_usd: 1, total_sell_usd: 1 })
        .lean();
    return rows.map((u) => {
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
exports.getVolumeLeaderboard = getVolumeLeaderboard;
const getReferralLeaderboard = async (page = 0, limit = 5) => {
    const skip = page * limit;
    const rows = await models_1.UserSchema.find({ retired: false })
        .sort({ referral_count: -1, referral_txns: -1 })
        .skip(skip)
        .limit(limit)
        .select({ _id: 0, username: 1, referral_count: 1, total_trades: 1, total_volume_usd: 1, total_buy_usd: 1, total_sell_usd: 1 })
        .lean();
    return rows.map((u) => {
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
exports.getReferralLeaderboard = getReferralLeaderboard;
const getLeaderboardUserCount = async () => {
    try {
        return await models_1.UserSchema.countDocuments({ retired: false });
    }
    catch (e) {
        console.log('getLeaderboardUserCount failed');
        return 0;
    }
};
exports.getLeaderboardUserCount = getLeaderboardUserCount;
