"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = errorMiddleware;
const ApiError_1 = __importDefault(require("../errors/ApiError"));
function errorMiddleware(err, req, res, next) {
    const status = err instanceof ApiError_1.default ? err.statusCode : 500;
    res.status(status).json({ message: err.message || 'Internal Server Error' });
}
