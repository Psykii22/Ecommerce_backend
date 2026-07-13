import {z} from "zod";
export const UserResponseSchema = z.object({
    id:z.string(),
    firstName: z.string(),
    lastName: z.string().nullable(),
    email: z.email(),
    phoneNumber: z.string().nullable(),
    role: z.enum(["USER", "SELLER", "ADMIN"]).optional(),
    createdAt: z.date(),
    updatedAt: z.date(),
})

export type UserResponseDTO = z.infer<typeof UserResponseSchema>;
