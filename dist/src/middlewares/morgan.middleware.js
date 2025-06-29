"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Fichier: src/middlewares/morgan.middleware.ts
const morgan_1 = __importDefault(require("morgan"));
const morganMiddleware = (0, morgan_1.default)('dev');
exports.default = morganMiddleware;
