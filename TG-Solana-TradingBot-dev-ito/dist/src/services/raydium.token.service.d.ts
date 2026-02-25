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
/// <reference types="mongoose" />
/// <reference types="mongoose/types/inferschematype" />
export declare const RaydiumTokenService: {
    create: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | undefined>;
    findById: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findLastOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    find: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    } & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    updateOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    findOneAndUpdate: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    deleteOne: (props: any) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        symbol: string;
        name: string;
        mint: string;
        isAmm: boolean;
        poolId: string;
        creation_ts: number;
        ammKeys?: {
            id: string;
            baseMint: string;
            quoteMint: string;
            lpMint: string;
            baseDecimals: number;
            quoteDecimals: number;
            lpDecimals: number;
            version: number;
            programId: string;
            authority: string;
            openOrders: string;
            targetOrders: string;
            baseVault: string;
            quoteVault: string;
            withdrawQueue: string;
            lpVault: string;
            marketVersion: number;
            marketProgramId: string;
            marketId: string;
            marketAuthority: string;
            marketBaseVault: string;
            marketQuoteVault: string;
            marketBids: string;
            marketAsks: string;
            marketEventQueue: string;
            lookupTableAccount: string;
        } | null | undefined;
        clmmKeys?: {
            id: string;
            lookupTableAccount: string;
            mintProgramIdA: string;
            mintProgramIdB: string;
            mintA: string;
            mintB: string;
            vaultA: string;
            vaultB: string;
            mintDecimalsA: number;
            mintDecimalsB: number;
            rewardInfos: import("mongoose").Types.DocumentArray<{
                mint: string;
                programId: string;
            }>;
            tvl: number;
            ammConfig?: {
                id: string;
                index: number;
                protocolFeeRate: number;
                tradeFeeRate: number;
                tickSpacing: number;
                fundFeeRate: number;
                fundOwner: string;
                description: string;
            } | null | undefined;
            day?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            week?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
            month?: {
                volume: number;
                volumeFee: number;
                feeA: number;
                feeB: number;
                feeApr: number;
                apr: number;
                priceMin: number;
                priceMax: number;
                rewardApr?: {
                    A: number;
                    B: number;
                    C: number;
                } | null | undefined;
            } | null | undefined;
        } | null | undefined;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
};
//# sourceMappingURL=raydium.token.service.d.ts.map