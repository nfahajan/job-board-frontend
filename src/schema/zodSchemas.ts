// lib/zodSchemas.ts
import * as z from "zod";

export const jobSeekerSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  phone: z.string().optional(),
  resumeUrl: z.string().url().optional(),
});

export const employerSchema = z.object({
  companyName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  website: z.string().url().optional(),
  address: z.string().optional(),
  logoUrl: z.string().url().optional(),
});
