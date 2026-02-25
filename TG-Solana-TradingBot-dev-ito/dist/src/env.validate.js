"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEnv = void 0;
const required = (k) => {
    const v = process.env[k];
    if (!v)
        throw new Error(`Missing required env: ${k}`);
    return v;
};
const validateEnv = () => {
    const mongoUrl = required("MONGODB_URL");
    // Validate MongoDB URL format
    if (!mongoUrl.includes('mongodb')) {
        throw new Error(`Invalid MONGODB_URL format: ${mongoUrl}`);
    }
    required("TELEGRAM_BOT_API_TOKEN");
    // wallet encryption key
    required("WALLET_MASTER_KEY");
    console.log('✓ Environment variables validated');
    // Optional but recommended:
    // RPC_URL, HELIUS_API_KEY, JUPITER_BASE_URL, etc.
};
exports.validateEnv = validateEnv;
