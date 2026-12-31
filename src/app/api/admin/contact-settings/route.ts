import { NextResponse } from "next/server";
import { createClient, createAdminClient } from "@/lib/supabase/server";
import { getContactSettings } from "@/lib/contact-settings";
import { updateContactSettingsSchema } from "@/lib/validators/contact-settings";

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

  const settings = await getContactSettings();
  return NextResponse.json({ settings });
}

export async function PATCH(request: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = updateContactSettingsSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Invalid contact settings.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("contact_settings")
      .upsert(
        {
          id: 1,
          address: parsed.data.address,
          phone: parsed.data.phone,
          email: parsed.data.email,
          maps_url: parsed.data.maps_url,
        },
        { onConflict: "id" }
      )
      .select("address, phone, email, maps_url")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to save hotel settings." },
        { status: 500 }
      );
    }

    return NextResponse.json({ settings: data });
  } catch {
    return NextResponse.json(
      { error: "Failed to save hotel settings." },
      { status: 500 }
    );
  }
}
