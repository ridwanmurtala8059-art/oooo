export type LeaderboardRow = {
    username: string;
    roiPct: number;
    totalTrades: number;
    totalVolumeUsd: number;
    referralCount?: number;
};
export declare const getRoiLeaderboard: (page?: number, limit?: number) => Promise<LeaderboardRow[]>;
export declare const getVolumeLeaderboard: (page?: number, limit?: number) => Promise<LeaderboardRow[]>;
export declare const getReferralLeaderboard: (page?: number, limit?: number) => Promise<LeaderboardRow[]>;
export declare const getLeaderboardUserCount: () => Promise<number>;
//# sourceMappingURL=leaderboard.service.d.ts.map