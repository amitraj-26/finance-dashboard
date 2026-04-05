// src/validations/record.validation.js
import { z } from 'zod';

export const recordSchema = z.object({
  amount: z.number(),
  type: z.string(),
  category: z.string(),
  date: z.string()
});