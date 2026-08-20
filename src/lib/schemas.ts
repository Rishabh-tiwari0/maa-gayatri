import { z } from "zod";

export const appointmentSchema = z.object({
  patientName: z.string().min(2, "Enter your full name"),
  patientEmail: z.string().email("Enter a valid email address"),
  patientPhone: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(15, "Enter a valid phone number"),
  doctorId: z.string().min(1, "Select a doctor"),
  appointmentDate: z.string().min(1, "Select a date"),
  message: z.string().max(500, "Keep notes under 500 characters").optional().or(z.literal("")),
});
export type AppointmentInput = z.infer<typeof appointmentSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(10, "Enter a valid phone number").max(15, "Enter a valid phone number"),
  message: z.string().min(5, "Message is too short"),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const enquirySchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(10, "Enter a valid phone number").max(15, "Enter a valid phone number"),
  subject: z.string().min(3, "Enter a subject"),
  message: z.string().min(5, "Message is too short"),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;
