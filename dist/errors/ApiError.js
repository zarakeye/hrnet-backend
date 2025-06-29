"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Fichier: src/errors/ApiError.ts
class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }
}
exports.default = ApiError;
