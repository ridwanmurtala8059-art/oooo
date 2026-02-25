"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeeService = void 0;
const web3_js_1 = require("@solana/web3.js");
const bs58_1 = __importDefault(require("bs58"));
const referral_service_1 = require("./referral.service");
const stats_aggregator_1 = require("./stats.aggregator");
const config_1 = require("../config");
const spl_token_1 = require("@solana/spl-token");
class FeeService {
    async getFeeInstructions(total_fee_in_sol, total_fee_in_token, username, pk, mint, isToken2022) {
        try {
            const wallet = web3_js_1.Keypair.fromSecretKey(bs58_1.default.decode(pk));
            let ref_info = await (0, referral_service_1.get_referral_info)(username);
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
                    const usedCode = ref_info?.uniquecode || ref_info?.referral_code || "";
                    if (usedCode && referralFeeLamports > 0) {
                        await stats_aggregator_1.StatsAggregator.recordReferralTxn(usedCode, referralFeeLamports / 1000000000);
                    }
                }
                if (cashbackLamports > 0) {
                    await stats_aggregator_1.StatsAggregator.recordCashback(username, cashbackLamports / 1000000000);
                }
            }
            catch (e) { }
            console.log("Fee total:", total_fee_in_sol, total_fee_in_token, referralFeeLamports, cashbackLamports);
            const instructions = [];
            if (platformLamports > 0) {
                instructions.push(web3_js_1.SystemProgram.transfer({
                    fromPubkey: wallet.publicKey,
                    toPubkey: config_1.RESERVE_WALLET,
                    lamports: platformLamports,
                }));
            }
            if (total_fee_in_token) {
                // Burn
                const ata = (0, spl_token_1.getAssociatedTokenAddressSync)(new web3_js_1.PublicKey(mint), wallet.publicKey, true, isToken2022 ? spl_token_1.TOKEN_2022_PROGRAM_ID : spl_token_1.TOKEN_PROGRAM_ID);
                instructions.push((0, spl_token_1.createBurnInstruction)(ata, new web3_js_1.PublicKey(mint), wallet.publicKey, BigInt(total_fee_in_token), [], isToken2022 ? spl_token_1.TOKEN_2022_PROGRAM_ID : spl_token_1.TOKEN_PROGRAM_ID));
            }
            return instructions;
        }
        catch (e) {
            console.log("- Fee handler has issue", e);
            return [];
        }
    }
}
exports.FeeService = FeeService;
