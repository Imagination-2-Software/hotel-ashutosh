import { z } from "zod";

export interface ContactSettings {
  address: string;
  phone: string;
  email: string;
  maps_url: string;
}

export const updateContactSettingsSchema = z.object({
  address: z
    .string()
    .trim()
    .min(3, "Please enter a valid hotel address.")
    .max(300, "Address is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number.")
    .max(30, "Contact number is too long.")
    .regex(/^[+\d\s()-]+$/, "Contact number contains invalid characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150, "Email address is too long."),
  maps_url: z
    .string()
    .trim()
    .url("Please enter a valid Google Maps URL.")
    .max(500, "Google Maps URL is too long.")
    .refine(
      (url) => url.startsWith("https://") || url.startsWith("http://"),
      "Google Maps URL must start with http:// or https://"
    ),
});
