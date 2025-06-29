"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const zod_1 = require("zod");
const envSchema = zod_1.z.object({
    DATABASE_URL: zod_1.z.string().url(),
    PORT: zod_1.z.string().optional(),
    JWT_SECRET: zod_1.z.string().min(10),
    JWT_EXPIRE: zod_1.z.union([
        zod_1.z.literal('7d'),
        zod_1.z.literal('1d'),
        zod_1.z.literal('1h'),
        zod_1.z.literal('30m'),
        zod_1.z.literal('15m'),
    ]).default('7d'),
    COOKIE_EXPIRE: zod_1.z.string().default('7'),
    NODE_ENV: zod_1.z.enum(['development', 'production', 'test']).default('development'),
});
const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
    console.error('❌ Invalid environment variables:', parsed.error.format());
    process.exit(1);
}
exports.env = parsed.data;
