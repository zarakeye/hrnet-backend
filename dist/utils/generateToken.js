"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateToken = generateToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../config/config"));
function generateToken(userId) {
    try {
        return jsonwebtoken_1.default.sign({ id: userId }, config_1.default.jwtSecret, {
            expiresIn: config_1.default.jwtExpire,
        });
    }
    catch (err) {
        console.error("❌ JWT generation error:", err);
        throw new Error("Error generating token");
    }
}
