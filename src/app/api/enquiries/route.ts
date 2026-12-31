import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { createEnquirySchema } from "@/lib/validators/enquiry";

const MAX_BODY_BYTES = 4096;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload is too large." },
        { status: 413 }
      );
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload is too large." },
        { status: 413 }
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = createEnquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Invalid enquiry details.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Persistent rate limiting via Supabase PostgreSQL (5 enquiries / 15 min per IP)
    const clientIp = getClientIp(request);
    const { data: rateData, error: rateError } = await supabase.rpc(
      "check_enquiry_rate_limit",
      {
        p_key: `enquiry:${clientIp}`,
        p_window_seconds: 900,
        p_max_requests: 5,
      }
    );

    if (!rateError && Array.isArray(rateData) && rateData[0]?.allowed === false) {
      return NextResponse.json(
        { error: "Too many enquiries submitted. Please try again later." },
        { status: 429 }
      );
    }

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
  } catch (err) {
    const missingEnv: string[] = [];
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      missingEnv.push("NEXT_PUBLIC_SUPABASE_URL");
    }
    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      missingEnv.push("SUPABASE_SERVICE_ROLE_KEY");
    }
    console.error("[POST /api/enquiries] Unexpected error:", {
      name: err instanceof Error ? err.name : "UnknownError",
      message: err instanceof Error ? err.message : "Unexpected failure",
      missingEnv,
    });
    return NextResponse.json(
      { error: "Unable to process your request. Please try again." },
      { status: 500 }
    );
  }
}
