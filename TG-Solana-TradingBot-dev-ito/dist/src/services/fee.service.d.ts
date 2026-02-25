import { TransactionInstruction } from "@solana/web3.js";
export declare class FeeService {
    getFeeInstructions(total_fee_in_sol: number, total_fee_in_token: number, username: string, pk: string, mint: string, isToken2022: boolean): Promise<TransactionInstruction[]>;
}
//# sourceMappingURL=fee.service.d.ts.map