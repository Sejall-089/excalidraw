import { z } from "zod";

export const signupSchema = z.object({
  email: z.email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(2, "Name too short"),
  profilePhoto: z.string().optional(),
});

export const signinSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export const createRoomSchema = z.object({
  slug: z
    .string()
    .min(3)
    .max(30)
    .regex(/^[a-z0-9-]+$/),
});

export type SignupInput = z.infer<typeof signupSchema>;

export type SigninInput = z.infer<typeof signinSchema>;

export type CreateRoomInput = z.infer<typeof createRoomSchema>;
