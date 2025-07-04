import prisma from '../prisma/client';
import { CreateEmployeeInput, UpdateEmployeeInput } from '../schemas/employee.schema';

export const createEmployee = async (data: CreateEmployeeInput) => {
  return await prisma.employee.create({ data: { ...data, dateOfBirth: new Date(data.dateOfBirth), startDate: new Date(data.startDate) } });
};

export const getAllEmployees = async () => {
  return await prisma.employee.findMany();
};

export const getEmployeeById = async (id: string) => {
  return await prisma.employee.findUnique({ where: { id } });
};

export const updateEmployee = async (id: string, data: Partial<UpdateEmployeeInput>) => {
  const normalizedData = { ...data, dateOfBirth: new Date(data.dateOfBirth!), startDate: new Date(data.startDate!) };
  return await prisma.employee.update({ where: { id }, data: normalizedData });
};
export const deleteEmployee = async (id: string) => {
  return await prisma.employee.delete({ where: { id } });
};