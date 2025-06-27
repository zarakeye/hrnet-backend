import { z } from 'zod';

export const employeeSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  dateOfBirth: z.string(), // YYYY-MM-DD
  startDate: z.string(),   // YYYY-MM-DD
  street: z.string(),
  city: z.string(),
  state: z.string(),
  zipCode: z.string(),
  department: z.string(),
});

export const updateEmployeeSchema = employeeSchema.partial();

export type CreateEmployeeInput = z.infer<typeof employeeSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;