// Trade Fee Tier Service (MongoDB)
// Determines fee percent based on user tier.
// Rules:
// - Normal: 1%
// - Referred user: 0.9% (user.referral_code set)
// - VIP: 0.85% (user.is_vip true)

import { UserService } from "./user.service";

export const FeeTierService = {
  getUserFeePercent: async (username: string): Promise<number> => {
    try {
      const user = await UserService.findOne({ username });
      if (!user) return 0.01;

      if ((user as any).is_vip) return 0.0085;

      const referralCode = (user as any).referral_code;
      if (referralCode && referralCode !== "") return 0.009;

      return 0.01;
    } catch (e) {
      return 0.01;
    }
  },
};