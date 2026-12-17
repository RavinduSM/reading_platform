
import { z } from "zod";

export const registerUserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(80, "Name cannot exceed 80 characters."),

  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .transform((value) => value.toLowerCase()),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters.")
    .max(128, "Password cannot exceed 128 characters."),
});

export type RegisterUserInput = z.infer<
  typeof registerUserSchema
>;

export const loginUserSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .transform((value) => value.toLowerCase()),

  password: z
    .string()
    .min(1, "Password is required.")
    .max(128, "Invalid password."),
});

export type LoginUserInput = z.infer<typeof loginUserSchema>;


export const updateProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(80, "Name cannot exceed 80 characters.")
    .optional(),

  image: z
    .string()
    .url("Please provide a valid image URL.")
    .nullable()
    .optional(),
}).refine(
  (data) => data.name !== undefined || data.image !== undefined,
  {
    message: "At least one profile field must be provided.",
  }
);

export type UpdateProfileInput = z.infer<
  typeof updateProfileSchema
>;

export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, "Current password is required."),

  newPassword: z
    .string()
    .min(8, "New password must contain at least 8 characters.")
    .max(128, "New password cannot exceed 128 characters."),
}).refine(
  (data) => data.currentPassword !== data.newPassword,
  {
    message: "New password must be different from current password.",
    path: ["newPassword"],
  }
);

export type ChangePasswordInput = z.infer<
  typeof changePasswordSchema
>;