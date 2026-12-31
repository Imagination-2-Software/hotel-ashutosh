import { NextResponse } from "next/server";
import { createClient, createAdminClient } from "@/lib/supabase/server";
import { createTestimonialSchema } from "@/lib/validators/testimonial";

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || user.app_metadata?.role !== "admin") {
    return null;
  }
  return user;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: "Failed to load guest reviews." },
      { status: 500 }
    );
  }

  return NextResponse.json({ testimonials: data ?? [] });
}

export async function POST(request: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createTestimonialSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Invalid review details.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("testimonials")
      .insert({
        guest_name: parsed.data.guest_name,
        review_text: parsed.data.review_text,
        is_published: parsed.data.is_published,
        display_order: parsed.data.display_order,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to save guest review." },
        { status: 500 }
      );
    }

    return NextResponse.json({ testimonial: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save guest review." },
      { status: 500 }
    );
  }
}
