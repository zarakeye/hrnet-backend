"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateEmployeeSchema = exports.employeeSchema = void 0;
const zod_1 = require("zod");
exports.employeeSchema = zod_1.z.object({
    firstName: zod_1.z.string().min(1),
    lastName: zod_1.z.string().min(1),
    // dateOfBirth: zod_1.z.string(), // YYYY-MM-DD
    dateOfBirth: zod_1.preprocess((val) => new Date(val as string), zod_1.date()),
    // startDate: zod_1.z.string(), // YYYY-MM-DD
    startDate: zod_1.preprocess((val) => new Date(val as string), zod_1.date()),
    street: zod_1.z.string(),
    city: zod_1.z.string(),
    state: zod_1.z.string(),
    zipCode: zod_1.z.string(),
    department: zod_1.z.string(),
});
exports.updateEmployeeSchema = exports.employeeSchema.partial();
