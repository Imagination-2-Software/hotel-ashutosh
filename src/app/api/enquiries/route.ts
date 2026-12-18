import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { createEnquirySchema } from "@/lib/validators/enquiry";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createEnquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Invalid enquiry details.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const supabase = createAdminClient();
    const { error } = await supabase.from("enquiries").insert({
      full_name: parsed.data.full_name,
      phone_number: parsed.data.phone_number,
      preferred_suite: parsed.data.preferred_suite,
      check_in: parsed.data.check_in,
      check_out: parsed.data.check_out,
      status: "NEW",
    });

    if (error) {
      console.error("[POST /api/enquiries] Supabase insert error:", {
        code: error.code,
        message: error.message,
        hint: error.hint,
      });
      return NextResponse.json(
        { error: "Unable to save your enquiry right now. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Your reservation enquiry has been submitted." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request. Please try again." },
      { status: 500 }
    );
  }
}
