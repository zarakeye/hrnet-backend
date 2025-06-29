"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEmployee = exports.updateEmployee = exports.getEmployeeById = exports.getAllEmployees = exports.createEmployee = void 0;
const client_1 = __importDefault(require("../prisma/client"));
const createEmployee = (data) => {
    return client_1.default.employee.create({ data: { ...data, dateOfBirth: new Date(data.dateOfBirth), startDate: new Date(data.startDate) } });
};
exports.createEmployee = createEmployee;
const getAllEmployees = () => {
    return client_1.default.employee.findMany();
};
exports.getAllEmployees = getAllEmployees;
const getEmployeeById = (id) => {
    return client_1.default.employee.findUnique({ where: { id } });
};
exports.getEmployeeById = getEmployeeById;
const updateEmployee = (id, data) => {
    return client_1.default.employee.update({ where: { id }, data });
};
exports.updateEmployee = updateEmployee;
const deleteEmployee = (id) => {
    return client_1.default.employee.delete({ where: { id } });
};
exports.deleteEmployee = deleteEmployee;
