"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../config/config"));
const client_1 = __importDefault(require("../prisma/client"));
const ApiError_1 = __importDefault(require("../errors/ApiError"));
const protect = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token)
        throw new ApiError_1.default(401, 'Not authorized');
    try {
        const decoded = jsonwebtoken_1.default.verify(token, config_1.default.jwtSecret);
        const user = await client_1.default.user.findUnique({ where: { id: decoded.userId } });
        if (!user)
            throw new ApiError_1.default(401, 'User not found');
        req.user = user;
        next();
    }
    catch {
        throw new ApiError_1.default(401, 'Invalid token');
    }
};
exports.protect = protect;
