"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = require("../config");
const connectOptions = {
    autoCreate: true,
    retryReads: true,
    retryWrites: true,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
};
const connectMongodb = () => {
    console.log('Attempting to connect to MongoDB...');
    return mongoose_1.default.connect(config_1.MONGODB_URL, connectOptions)
        .then(() => {
        console.log('✓ MongoDB connection successful');
        return mongoose_1.default.connection;
    })
        .catch((error) => {
        console.error('✗ MongoDB connection failed:', error.message);
        throw error;
    });
};
exports.default = connectMongodb;
