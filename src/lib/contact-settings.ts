import { HOTEL_BRAND } from "@/data/navigation";
import { createClient } from "@/lib/supabase/server";
import type { ContactSettings } from "@/lib/validators/contact-settings";

export const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  address: HOTEL_BRAND.location,
  phone: HOTEL_BRAND.phone,
  email: HOTEL_BRAND.email,
  maps_url: "https://maps.google.com/?q=Hotel+Ashutosh+Varanasi",
};

export async function getContactSettings(): Promise<ContactSettings> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("contact_settings")
      .select("address, phone, email, maps_url")
      .eq("id", 1)
      .single();

    if (error || !data) {
      return DEFAULT_CONTACT_SETTINGS;
    }

    return {
      address: data.address,
      phone: data.phone,
      email: data.email,
      maps_url: data.maps_url,
    };
  } catch {
    return DEFAULT_CONTACT_SETTINGS;
  }
}
