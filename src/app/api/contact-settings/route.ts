import { NextResponse } from "next/server";
import { getContactSettings } from "@/lib/contact-settings";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await getContactSettings();
  return NextResponse.json(
    { settings },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
