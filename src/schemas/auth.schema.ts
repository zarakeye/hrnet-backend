import { z } from 'zod';

export const authSchema = z.object({
  firstName: z.string().min(1),

});

export const updateEmployeeSchema = authSchema.partial();

// Schéma pour la réponse avec les champs complets
export const employeeResponseSchema = authSchema.extend({
  id: z.string(),
  updatedAt: z.string().datetime(),
  createdAt: z.string().datetime(),
})

export type CreateEmployeeInput = z.infer<typeof authSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;
export type EmployeeResponse = z.infer<typeof employeeResponseSchema>;