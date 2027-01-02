import { z } from "zod";
import { ROOMS_DATA } from "@/data/rooms";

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
  guest_count: number | null;
  additional_requirements: string | null;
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

const VALID_ROOM_NAMES = ROOMS_DATA.map((room) => room.name);

function isValidCalendarDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [year, month, day] = dateStr.split("-").map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  return (
    d.getUTCFullYear() === year &&
    d.getUTCMonth() === month - 1 &&
    d.getUTCDate() === day
  );
}

function getTodayDateString(): string {
  // Use IST (UTC+5:30) for Hotel Aashutosh in Varanasi
  const now = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  return now.toISOString().slice(0, 10);
}

export const uuidSchema = z.string().uuid("Invalid enquiry ID.");

export const dateFilterSchema = z
  .string()
  .refine(isValidCalendarDate, "Invalid date filter.");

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
      .refine((val) => VALID_ROOM_NAMES.includes(val), {
        message: "Please select a valid room.",
      }),
    check_in: z
      .string()
      .refine(isValidCalendarDate, "Invalid check-in date.")
      .refine((val) => val >= getTodayDateString(), {
        message: "Check-in date cannot be in the past.",
      }),
    check_out: z
      .string()
      .refine(isValidCalendarDate, "Invalid check-out date."),
    guest_count: z
      .number()
      .int("Guest count must be a whole number.")
      .min(1, "At least 1 guest is required.")
      .max(20, "Maximum 20 guests allowed."),
    additional_requirements: z
      .string()
      .trim()
      .max(500, "Additional requirements must be 500 characters or fewer.")
      .optional()
      .transform((val) => (val && val.length > 0 ? val : null)),
  })
  .refine((data) => data.check_out > data.check_in, {
    message: "Check-out date must be after check-in date.",
    path: ["check_out"],
  });

export const updateEnquirySchema = z
  .object({
    status: z.enum(ENQUIRY_STATUSES).optional(),
    admin_notes: z.string().max(2000).nullable().optional(),
  })
  .refine(
    (data) => data.status !== undefined || data.admin_notes !== undefined,
    { message: "At least one field must be provided." }
  );
