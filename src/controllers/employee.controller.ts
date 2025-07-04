import { Request, Response } from 'express';
import * as service from '../sevices/employee.service';
import { employeeSchema, updateEmployeeSchema } from '../schemas/employee.schema';

/**
 * Get all employees
 * @summary Get all employees
 * @returns {Response}
 */
export const getAll = async (req: Request, res: Response) => {
  const employees = await service.getAllEmployees();
  console.log(employees);
  res.json(employees);
}

/**
 * Get an employee by ID
 * @summary Get an employee by ID
 * @param {string} id - Employee ID
 * @returns {Response}
 */
export const getById = async (req: Request, res: Response) => {
  const employee = await service.getEmployeeById(req.params.id);

  if (!employee) {
    res.status(404).json({ message: 'Employee not found' });
    return;
  }

  res.json(employee);
}

/**
 * Create a new employee
 * @summary Validates and creates a new employee record
 * @param {Request} req - Express request object containing the employee data in the body
 * @param {Response} res - Express response object
 * @returns {Response} 201 with created employee data, or 400 with validation error message
 */
export const create = async (req: Request, res: Response) => {
  const parsed = employeeSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ message: parsed.error });
    return;
  }

  const employee = await service.createEmployee(parsed.data);
  res.status(201).json(employee);
}

/**
 * Update an employee
 * @summary Validates and updates an existing employee record
 * @param {string} id - Employee ID
 * @param {Request} req - Express request object containing the employee data in the body
 * @param {Response} res - Express response object
 * @returns {Response} 200 with updated employee data, or 400 with validation error message
 */
export const update = async (req: Request, res: Response) => {
  try {
    const parsed = updateEmployeeSchema.safeParse(req.body);

    if (!parsed.success) {
      console.error("❌ Validation error: ", parsed.error.format());
      res.status(400).json({ message: parsed.error.format() });
      return;
    }

    const updated = await service.updateEmployee(req.params.id, parsed.data);
    res.status(200).json(updated);
  } catch (error) {
    console.error("❌ Error during employee update: ", error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

/**
 * Delete an employee
 * @summary Deletes an existing employee record
 * @param {string} id - Employee ID
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 * @returns {Response} 204 on successful deletion
 */
export const remove = async (req: Request, res: Response) => {
  await service.deleteEmployee(req.params.id);
  res.sendStatus(204);
}