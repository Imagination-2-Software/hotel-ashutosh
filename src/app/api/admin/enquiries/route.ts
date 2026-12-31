import { NextResponse } from "next/server";
import { createClient, createAdminClient } from "@/lib/supabase/server";
import {
  ENQUIRY_STATUSES,
  dateFilterSchema,
} from "@/lib/validators/enquiry";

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

export async function GET(request: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim() ?? "";
    const status = searchParams.get("status")?.trim() ?? "ALL";
    const date = searchParams.get("date")?.trim() ?? "";
    const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
    const pageSize = 10;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const supabase = createAdminClient();

    let query = supabase
      .from("enquiries")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, to);

    if (
      status !== "ALL" &&
      (ENQUIRY_STATUSES as readonly string[]).includes(status)
    ) {
      query = query.eq("status", status);
    }

    if (date) {
      const parsedDate = dateFilterSchema.safeParse(date);
      if (!parsedDate.success) {
        return NextResponse.json(
          { error: "Invalid date filter." },
          { status: 400 }
        );
      }
      query = query
        .gte("created_at", `${parsedDate.data}T00:00:00.000Z`)
        .lte("created_at", `${parsedDate.data}T23:59:59.999Z`);
    }

    if (search) {
      const sanitizedSearch = search.replace(/[,().*%\\]/g, "").slice(0, 100);
      if (sanitizedSearch) {
        query = query.or(
          `full_name.ilike.%${sanitizedSearch}%,phone_number.ilike.%${sanitizedSearch}%`
        );
      }
    }

    const { data, count, error } = await query;
    if (error) {
      console.error("[GET /api/admin/enquiries] Supabase query error:", {
        code: error.code,
        message: error.message,
        hint: error.hint,
      });
      return NextResponse.json(
        { error: "Failed to load enquiries." },
        { status: 500 }
      );
    }

    // Fetch status counts for dashboard summary
    const { data: allStatuses } = await supabase
      .from("enquiries")
      .select("status");

    const stats = {
      total: allStatuses?.length ?? 0,
      NEW: 0,
      CONTACTED: 0,
      CONFIRMED: 0,
      CLOSED: 0,
    };

    allStatuses?.forEach((row) => {
      if (row.status in stats) {
        stats[row.status as keyof typeof stats] += 1;
      }
    });

    return NextResponse.json({
      enquiries: data ?? [],
      totalCount: count ?? 0,
      page,
      pageSize,
      stats,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[GET /api/admin/enquiries] Unexpected error:", message);
    return NextResponse.json(
      { error: "Failed to load enquiries." },
      { status: 500 }
    );
  }
}
