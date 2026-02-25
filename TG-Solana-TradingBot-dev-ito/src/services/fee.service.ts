import {
  Keypair,
  PublicKey,
  SystemProgram,
  TransactionInstruction,
} from "@solana/web3.js";
import bs58 from "bs58";
import { get_referral_info } from "./referral.service";
import { StatsAggregator } from "./stats.aggregator";
import { RESERVE_WALLET } from "../config";
import {
  TOKEN_2022_PROGRAM_ID,
  TOKEN_PROGRAM_ID,
  createBurnInstruction,
  getAssociatedTokenAddressSync,
} from "@solana/spl-token";

export class FeeService {
  async getFeeInstructions(
    total_fee_in_sol: number,
    total_fee_in_token: number,
    username: string,
    pk: string,
    mint: string,
    isToken2022: boolean
  ) {
    try {
      const wallet = Keypair.fromSecretKey(bs58.decode(pk));
      let ref_info = await get_referral_info(username);
      console.log("🚀 ~ ref_info:", ref_info);

      
      // Rewards model:
      // - 75% platform (on-chain to RESERVE_WALLET)
      // - 20% referral (recorded in DB, withdrawable later)
      // - 5% cashback (recorded in DB, withdrawable later)
      // On-chain transfer is kept simple: 100% of fee goes to RESERVE_WALLET.
      const referralFeePercent = 20;
      const cashbackPercent = 5;

      const referralFeeLamports = Number(((total_fee_in_sol * referralFeePercent) / 100).toFixed(0));
      const cashbackLamports = Number(((total_fee_in_sol * cashbackPercent) / 100).toFixed(0));
      const platformLamports = total_fee_in_sol;

      // Record referral + cashback as internal rewards (best-effort)
      try {
        if (ref_info?.referral) {
          // ref_info.referral_code is the code the trader used to join (maps to referrer's referrer_code)
          const usedCode = (ref_info as any)?.uniquecode || (ref_info as any)?.referral_code || "";
          if (usedCode && referralFeeLamports > 0) {
            await StatsAggregator.recordReferralTxn(usedCode, referralFeeLamports / 1_000_000_000);
          }
        }
        if (cashbackLamports > 0) {
          await StatsAggregator.recordCashback(username, cashbackLamports / 1_000_000_000);
        }
      } catch (e) {}


      console.log(
        "Fee total:",
        total_fee_in_sol,
        total_fee_in_token,
        referralFeeLamports,
        cashbackLamports
      );
      const instructions: TransactionInstruction[] = [];
      if (platformLamports > 0) {
        instructions.push(
          SystemProgram.transfer({
            fromPubkey: wallet.publicKey,
            toPubkey: RESERVE_WALLET,
            lamports: platformLamports,
          })
        );
      }

      if (total_fee_in_token) {
        // Burn
        const ata = getAssociatedTokenAddressSync(
          new PublicKey(mint),
          wallet.publicKey,
          true,
          isToken2022 ? TOKEN_2022_PROGRAM_ID : TOKEN_PROGRAM_ID
        );
        instructions.push(
          createBurnInstruction(
            ata,
            new PublicKey(mint),
            wallet.publicKey,
            BigInt(total_fee_in_token),
            [],
            isToken2022 ? TOKEN_2022_PROGRAM_ID : TOKEN_PROGRAM_ID
          )
        );
      }
      return instructions;
    } catch (e) {
      console.log("- Fee handler has issue", e);
      return [];
    }
  }
}
