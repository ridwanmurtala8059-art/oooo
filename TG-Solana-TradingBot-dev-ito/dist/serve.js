"use strict";
require("dotenv").config();
const startTradeBot = require("./src/main").default;
const connectMongodb = require("./src/services/mongodb").default;
// connect mongodb
connectMongodb()
    .then(() => {
    console.log('✓ MongoDB connected');
    console.log('✓ Bot initializing...\n');
    // start tradeBot
    startTradeBot();
})
    .catch((error) => {
    console.error("✗ MongoDB connect failed:", error.message);
    process.exit(1);
});
