"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.update = exports.create = exports.getById = exports.getAll = void 0;
const service = __importStar(require("../sevices/employee.service"));
const employee_schema_1 = require("../schemas/employee.schema");
/**
 * Get all employees
 * @summary Get all employees
 * @returns {Response}
 */
const getAll = async (req, res) => {
    const employees = await service.getAllEmployees();
    console.log(employees);
    res.json(employees);
};
exports.getAll = getAll;
/**
 * Get an employee by ID
 * @summary Get an employee by ID
 * @param {string} id - Employee ID
 * @returns {Response}
 */
const getById = async (req, res) => {
    const employee = await service.getEmployeeById(req.params.id);
    if (!employee) {
        res.status(404).json({ message: 'Employee not found' });
        return;
    }
    res.json(employee);
};
exports.getById = getById;
/**
 * Create a new employee
 * @summary Validates and creates a new employee record
 * @param {Request} req - Express request object containing the employee data in the body
 * @param {Response} res - Express response object
 * @returns {Response} 201 with created employee data, or 400 with validation error message
 */
const create = async (req, res) => {
    const parsed = employee_schema_1.employeeSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ message: parsed.error });
        return;
    }
    const employee = await service.createEmployee(parsed.data);
    res.status(201).json(employee);
};
exports.create = create;
/**
 * Update an employee
 * @summary Validates and updates an existing employee record
 * @param {string} id - Employee ID
 * @param {Request} req - Express request object containing the employee data in the body
 * @param {Response} res - Express response object
 * @returns {Response} 200 with updated employee data, or 400 with validation error message
 */
const update = async (req, res) => {
    try {
        const parsed = employee_schema_1.updateEmployeeSchema.safeParse(req.body);
        if (!parsed.success) {
            console.error("❌ Validation error: ", parsed.error.format());
            res.status(400).json({ message: parsed.error.format() });
            return;
        }
        const updated = await service.updateEmployee(req.params.id, parsed.data);
        res.status(200).json(updated);
    }
    catch (error) {
        console.error("❌ Error during employee update: ", error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};
exports.update = update;
/**
 * Delete an employee
 * @summary Deletes an existing employee record
 * @param {string} id - Employee ID
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 * @returns {Response} 204 on successful deletion
 */
const remove = async (req, res) => {
    await service.deleteEmployee(req.params.id);
    res.sendStatus(204);
};
exports.remove = remove;
