import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2),
  email: z.email(),
  password: z.string().min(15).max(128),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = registerSchema.pick({
  email: true,
  password: true,
});
