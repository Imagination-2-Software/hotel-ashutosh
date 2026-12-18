import { z } from "zod";

export const ENQUIRY_STATUSES = [
  "NEW",
  "CONTACTED",
  "CONFIRMED",
  "CLOSED",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export interface EnquiryRecord {
  id: string;
  full_name: string;
  phone_number: string;
  preferred_suite: string;
  check_in: string;
  check_out: string;
  status: EnquiryStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

// Normalizes Indian phone numbers (+91 / 91 / 0 / spaces / hyphens) and validates 10-digit mobile starting 6-9
export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91${digits.slice(2)}`;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return `+91${digits.slice(1)}`;
  }
  if (digits.length === 10) {
    return `+91${digits}`;
  }
  return raw.trim();
}

export const createEnquirySchema = z
  .object({
    full_name: z
      .string()
      .trim()
      .min(2, "Please enter your full name.")
      .max(120, "Full name is too long."),
    phone_number: z
      .string()
      .trim()
      .transform(normalizeIndianPhone)
      .refine((val) => /^\+91[6-9]\d{9}$/.test(val), {
        message: "Please enter a valid 10-digit Indian mobile number.",
      }),
    preferred_suite: z
      .string()
      .trim()
      .min(1, "Please select a preferred suite."),
    check_in: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid check-in date."),
    check_out: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid check-out date."),
  })
  .refine((data) => new Date(data.check_out) > new Date(data.check_in), {
    message: "Check-out date must be after check-in date.",
    path: ["check_out"],
  });

export const updateEnquirySchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),
  admin_notes: z.string().max(2000).nullable().optional(),
});
