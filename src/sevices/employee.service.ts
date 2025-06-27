import prisma from '../prisma/client';
import { CreateEmployeeInput, UpdateEmployeeInput } from '../schemas/employee.schema';

export const createEmployee = (data: CreateEmployeeInput) => {
  return prisma.employee.create({ data: { ...data, dateOfBirth: new Date(data.dateOfBirth), startDate: new Date(data.startDate) } });
};

export const getAllEmployees = () => {
  return prisma.employee.findMany();
};

export const getEmployeeById = (id: string) => {
  return prisma.employee.findUnique({ where: { id } });
};

export const updateEmployee = (id: string, data: UpdateEmployeeInput) => {
  return prisma.employee.update({ where: { id }, data });
};

export const deleteEmployee = (id: string) => {
  return prisma.employee.delete({ where: { id } });
};