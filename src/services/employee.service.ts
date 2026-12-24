import prisma from '../prisma/client';
import { CreateEmployeeInput, UpdateEmployeeInput } from '../schemas/employee.schema';

export const createEmployee = async (data: CreateEmployeeInput) => {
  return await prisma.employee.create({ data: { ...data, dateOfBirth: new Date(data.dateOfBirth), startDate: new Date(data.startDate) } });
};

export const getAllEmployees = async () => {
  //   return await prisma.employee.findMany();
  try {
    const employees = await prisma.employee.findMany();
    return employees;
  } catch (error) {
    console.error('Error retrieving employees:', error);
    throw new Error('Could not retrieve employees');
  }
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

/**
 * Get the timestamp of the last update to any employee
 * @returns {Promise<Date>} The timestamp of the last update
 */
export const getLastUpdateTimestamp = async (): Promise<Date> => {
  try {
    // Trouve l'employé modifié le plus récemment
    const mostRecentUpdate = await prisma.employee.findFirst({
      orderBy: { updatedAt: 'desc' },
      select: { updatedAt: true },
    })

    return mostRecentUpdate ? mostRecentUpdate.updatedAt : new Date(0);
  } catch (error) {
    console.error('Error getting last update timestamp:', error);
    throw new Error('Could not retrieve last update timestamp');
  }
};