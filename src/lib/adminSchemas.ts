import { z } from "zod";

export const doctorSchema = z.object({
  name: z.string().min(2, "Enter a name"),
  specialization: z.string().min(2, "Enter a specialization"),
  contact: z.string().min(6, "Enter a contact number"),
  availability: z.string().min(2, "Enter availability"),
});
export type DoctorInput = z.infer<typeof doctorSchema>;

export const appointmentStatusSchema = z.object({
  status: z.enum(["pending", "confirmed", "cancelled"]),
});
