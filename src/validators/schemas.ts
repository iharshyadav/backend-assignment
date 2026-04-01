import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  role: z.enum(["Viewer", "Analyst", "Admin"]),
  status: z.enum(["active", "inactive"]).optional(),
});

export const updateUserSchema = createUserSchema.partial().refine(
  (payload) => Object.keys(payload).length > 0,
  "At least one field must be provided"
);

export const createRecordSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(["income", "expense"]),
  category: z.string().min(2).max(50),
  date: z.string().date(),
  notes: z.string().max(300).optional(),
});

export const updateRecordSchema = createRecordSchema.partial().refine(
  (payload) => Object.keys(payload).length > 0,
  "At least one field must be provided"
);

export const listRecordsQuerySchema = z.object({
  type: z.enum(["income", "expense"]).optional(),
  category: z.string().optional(),
  from: z.string().date().optional(),
  to: z.string().date().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});
