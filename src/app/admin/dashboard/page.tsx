"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Phone,
  LogOut,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  ENQUIRY_STATUSES,
  EnquiryRecord,
  EnquiryStatus,
} from "@/lib/validators/enquiry";
import type { TestimonialRecord } from "@/lib/validators/testimonial";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

interface DashboardStats {
  total: number;
  NEW: number;
  CONTACTED: number;
  CONFIRMED: number;
  CLOSED: number;
}

const STATUS_STYLE: Record<EnquiryStatus, string> = {
  NEW: "bg-gold/15 text-gold border-gold/30",
  CONTACTED: "bg-beige text-wood-dark border-sand",
  CONFIRMED: "bg-wood-dark text-ivory border-wood-dark",
  CLOSED: "bg-ivory text-wood-medium border-sand",
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    NEW: 0,
    CONTACTED: 0,
    CONFIRMED: 0,
    CLOSED: 0,
  });
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRecord | null>(
    null
  );
  const [notesDraft, setNotesDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState<EnquiryStatus>("NEW");
  const [saving, setSaving] = useState(false);

  const [activeTab, setActiveTab] = useState<
    "enquiries" | "settings" | "reviews"
  >("enquiries");
  const [reviews, setReviews] = useState<TestimonialRecord[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewForm, setReviewForm] = useState<{
    id: string | null;
    guest_name: string;
    review_text: string;
    is_published: boolean;
  }>({
    id: null,
    guest_name: "",
    review_text: "",
    is_published: false,
  });
  const [reviewSaving, setReviewSaving] = useState(false);
  const [reviewFeedback, setReviewFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [settingsForm, setSettingsForm] = useState({
    address: "",
    phone: "",
    email: "",
    maps_url: "",
  });
  const [settingsLoading, setSettingsLoading] = useState(false);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsFeedback, setSettingsFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        status: statusFilter,
      });
      if (search.trim()) params.set("search", search.trim());
      if (dateFilter) params.set("date", dateFilter);

      const res = await fetch(`/api/admin/enquiries?${params.toString()}`);
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to load enquiries.");
        return;
      }
      setEnquiries(data.enquiries ?? []);
      setTotalCount(data.totalCount ?? 0);
      if (data.stats) setStats(data.stats);
    } catch {
      setError("Network error while loading enquiries.");
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter, dateFilter, router]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchEnquiries();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchEnquiries]);

  const fetchSettings = useCallback(async () => {
    setSettingsLoading(true);
    try {
      const res = await fetch("/api/admin/contact-settings");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (res.ok && data.settings) {
        setSettingsForm(data.settings);
      }
    } catch {
      // Keep current form values if network fails
    } finally {
      setSettingsLoading(false);
    }
  }, [router]);

  const fetchReviews = useCallback(async () => {
    setReviewsLoading(true);
    try {
      const res = await fetch("/api/admin/testimonials");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (res.ok && Array.isArray(data.testimonials)) {
        setReviews(data.testimonials);
      }
    } catch {
      // Ignore transient network errors
    } finally {
      setReviewsLoading(false);
    }
  }, [router]);

  const openReviewsTab = () => {
    setActiveTab("reviews");
    if (reviews.length === 0) {
      void fetchReviews();
    }
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewSaving) return;
    setReviewSaving(true);
    setReviewFeedback(null);

    try {
      const isEdit = Boolean(reviewForm.id);
      const url = isEdit
        ? `/api/admin/testimonials/${reviewForm.id}`
        : "/api/admin/testimonials";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guest_name: reviewForm.guest_name,
          review_text: reviewForm.review_text,
          is_published: reviewForm.is_published,
          ...(isEdit ? {} : { display_order: reviews.length }),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setReviewFeedback({
          type: "error",
          message: data.error ?? "Failed to save guest review.",
        });
        return;
      }

      setReviewForm({
        id: null,
        guest_name: "",
        review_text: "",
        is_published: false,
      });
      setReviewFeedback({
        type: "success",
        message: isEdit
          ? "Guest review updated."
          : "Guest review added (unpublished by default).",
      });
      await fetchReviews();
    } catch {
      setReviewFeedback({
        type: "error",
        message: "Network error while saving review.",
      });
    } finally {
      setReviewSaving(false);
    }
  };

  const handleTogglePublish = async (item: TestimonialRecord) => {
    const res = await fetch(`/api/admin/testimonials/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_published: !item.is_published }),
    });
    if (res.ok) {
      await fetchReviews();
    }
  };

  const handleMoveReview = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= reviews.length) return;
    const current = reviews[index];
    const swapWith = reviews[targetIndex];
    if (!current || !swapWith) return;

    await Promise.all([
      fetch(`/api/admin/testimonials/${current.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ display_order: targetIndex }),
      }),
      fetch(`/api/admin/testimonials/${swapWith.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ display_order: index }),
      }),
    ]);
    await fetchReviews();
  };

  const handleDeleteReview = async (id: string) => {
    if (!window.confirm("Delete this guest review permanently?")) return;
    const res = await fetch(`/api/admin/testimonials/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await fetchReviews();
    }
  };

  const openSettingsTab = () => {
    setActiveTab("settings");
    if (!settingsForm.address) {
      void fetchSettings();
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (settingsSaving) return;
    setSettingsSaving(true);
    setSettingsFeedback(null);

    try {
      const res = await fetch("/api/admin/contact-settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settingsForm),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setSettingsFeedback({
          type: "error",
          message: data.error ?? "Failed to save hotel settings.",
        });
        return;
      }
      if (data.settings) {
        setSettingsForm(data.settings);
      }
      setSettingsFeedback({
        type: "success",
        message: "Hotel contact settings saved successfully.",
      });
    } catch {
      setSettingsFeedback({
        type: "error",
        message: "Network error while saving settings.",
      });
    } finally {
      setSettingsSaving(false);
    }
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  const openDetails = (item: EnquiryRecord) => {
    setSelectedEnquiry(item);
    setStatusDraft(item.status);
    setNotesDraft(item.admin_notes ?? "");
  };

  const handleSaveDetails = async () => {
    if (!selectedEnquiry || saving) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${selectedEnquiry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: statusDraft,
          admin_notes: notesDraft,
        }),
      });
      if (res.ok) {
        setSelectedEnquiry(null);
        await fetchEnquiries();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this enquiry permanently?")) return;
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setSelectedEnquiry(null);
      await fetchEnquiries();
    }
  };

  const totalPages = Math.max(1, Math.ceil(totalCount / 10));

  return (
    <div className="min-h-screen bg-ivory text-wood-dark">
      {/* Top Header */}
      <header className="bg-surface border-b border-sand px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Logo variant="full" />
          <span className="hidden sm:inline-block h-5 w-px bg-sand" />
          <span className="hidden sm:inline-block text-xs uppercase tracking-[0.22em] text-wood-medium font-medium">
            Admin Dashboard
          </span>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-wood-medium hover:text-gold transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Section Tabs */}
        <div className="flex items-center gap-6 border-b border-sand">
          <button
            type="button"
            onClick={() => setActiveTab("enquiries")}
            className={`pb-3 text-xs uppercase tracking-[0.22em] font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === "enquiries"
                ? "border-gold text-wood-dark"
                : "border-transparent text-wood-medium hover:text-wood-dark"
            }`}
          >
            Enquiries
          </button>
          <button
            type="button"
            onClick={openSettingsTab}
            className={`pb-3 text-xs uppercase tracking-[0.22em] font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === "settings"
                ? "border-gold text-wood-dark"
                : "border-transparent text-wood-medium hover:text-wood-dark"
            }`}
          >
            Hotel Settings
          </button>
          <button
            type="button"
            onClick={openReviewsTab}
            className={`pb-3 text-xs uppercase tracking-[0.22em] font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === "reviews"
                ? "border-gold text-wood-dark"
                : "border-transparent text-wood-medium hover:text-wood-dark"
            }`}
          >
            Guest Reviews
          </button>
        </div>

        {activeTab === "reviews" ? (
          <section className="space-y-8">
            <div className="border-b border-sand pb-4">
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-wood-dark">
                Guest Reviews
              </h1>
              <p className="text-sm text-wood-medium mt-1">
                Manage guest testimonials. New reviews remain unpublished by
                default until you publish them.
              </p>
            </div>

            {reviewFeedback && (
              <div
                role="alert"
                className={`p-3 border text-sm ${
                  reviewFeedback.type === "success"
                    ? "bg-green-50 border-green-200 text-green-800"
                    : "bg-red-50 border-red-200 text-red-800"
                }`}
              >
                {reviewFeedback.message}
              </div>
            )}

            <form
              onSubmit={handleSaveReview}
              className="max-w-2xl bg-surface border border-sand p-6 space-y-4"
            >
              <h2 className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
                {reviewForm.id ? "Edit Guest Review" : "Add New Guest Review"}
              </h2>

              <div className="space-y-1">
                <label
                  htmlFor="review-guest-name"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Guest Name
                </label>
                <input
                  id="review-guest-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  value={reviewForm.guest_name}
                  onChange={(e) =>
                    setReviewForm((prev) => ({
                      ...prev,
                      guest_name: e.target.value,
                    }))
                  }
                  placeholder="e.g. Rajesh Sharma"
                  className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="review-text"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Guest Review
                </label>
                <textarea
                  id="review-text"
                  rows={3}
                  required
                  minLength={10}
                  maxLength={600}
                  value={reviewForm.review_text}
                  onChange={(e) =>
                    setReviewForm((prev) => ({
                      ...prev,
                      review_text: e.target.value,
                    }))
                  }
                  placeholder="Write the guest's review..."
                  className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold resize-y"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-wood-dark cursor-pointer">
                <input
                  type="checkbox"
                  checked={reviewForm.is_published}
                  onChange={(e) =>
                    setReviewForm((prev) => ({
                      ...prev,
                      is_published: e.target.checked,
                    }))
                  }
                  className="accent-gold"
                />
                <span>Publish on website</span>
              </label>

              <div className="flex items-center gap-3 pt-1">
                <Button type="submit" size="md" disabled={reviewSaving}>
                  {reviewSaving
                    ? "Saving..."
                    : reviewForm.id
                      ? "Update Review"
                      : "Add Review"}
                </Button>
                {reviewForm.id && (
                  <button
                    type="button"
                    onClick={() =>
                      setReviewForm({
                        id: null,
                        guest_name: "",
                        review_text: "",
                        is_published: false,
                      })
                    }
                    className="px-4 py-2 text-xs uppercase tracking-widest border border-sand text-wood-medium hover:text-wood-dark cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="bg-surface border border-sand divide-y divide-sand">
              {reviewsLoading ? (
                <p className="p-6 text-sm text-wood-medium">
                  Loading guest reviews...
                </p>
              ) : reviews.length === 0 ? (
                <p className="p-6 text-sm text-wood-medium">
                  No guest reviews yet.
                </p>
              ) : (
                reviews.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-2xl">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-wood-dark text-sm">
                          {item.guest_name}
                        </span>
                        <span
                          className={`text-[11px] uppercase tracking-widest px-2 py-0.5 border ${
                            item.is_published
                              ? "bg-gold/15 text-gold border-gold/30"
                              : "bg-ivory text-wood-medium border-sand"
                          }`}
                        >
                          {item.is_published ? "Published" : "Unpublished"}
                        </span>
                      </div>
                      <p className="text-sm text-wood-medium">
                        &ldquo;{item.review_text}&rdquo;
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handleMoveReview(idx, -1)}
                        disabled={idx === 0}
                        className="px-2.5 py-1.5 text-xs border border-sand text-wood-medium hover:border-gold disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleMoveReview(idx, 1)}
                        disabled={idx === reviews.length - 1}
                        className="px-2.5 py-1.5 text-xs border border-sand text-wood-medium hover:border-gold disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleTogglePublish(item)}
                        className="px-3 py-1.5 text-xs uppercase tracking-widest border border-gold text-wood-dark hover:bg-gold hover:text-white transition-colors cursor-pointer"
                      >
                        {item.is_published ? "Unpublish" : "Publish"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setReviewForm({
                            id: item.id,
                            guest_name: item.guest_name,
                            review_text: item.review_text,
                            is_published: item.is_published,
                          })
                        }
                        className="px-3 py-1.5 text-xs uppercase tracking-widest border border-sand text-wood-dark hover:border-gold cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteReview(item.id)}
                        className="px-3 py-1.5 text-xs uppercase tracking-widest border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        ) : activeTab === "settings" ? (
          <section className="max-w-2xl space-y-6">
            <div className="border-b border-sand pb-4">
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-wood-dark">
                Hotel Settings
              </h1>
              <p className="text-sm text-wood-medium mt-1">
                Update public hotel contact details displayed across the website.
              </p>
            </div>

            {settingsFeedback && (
              <div
                role="alert"
                className={`p-3 border text-sm ${
                  settingsFeedback.type === "success"
                    ? "bg-green-50 border-green-200 text-green-800"
                    : "bg-red-50 border-red-200 text-red-800"
                }`}
              >
                {settingsFeedback.message}
              </div>
            )}

            <form
              onSubmit={handleSaveSettings}
              className="bg-surface border border-sand p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1">
                <label
                  htmlFor="hotel-address"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Hotel Address
                </label>
                <input
                  id="hotel-address"
                  type="text"
                  required
                  disabled={settingsLoading}
                  value={settingsForm.address}
                  onChange={(e) =>
                    setSettingsForm((prev) => ({
                      ...prev,
                      address: e.target.value,
                    }))
                  }
                  className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="hotel-phone"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Contact Number
                </label>
                <input
                  id="hotel-phone"
                  type="text"
                  required
                  disabled={settingsLoading}
                  value={settingsForm.phone}
                  onChange={(e) =>
                    setSettingsForm((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="hotel-email"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Email Address
                </label>
                <input
                  id="hotel-email"
                  type="email"
                  required
                  disabled={settingsLoading}
                  value={settingsForm.email}
                  onChange={(e) =>
                    setSettingsForm((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="hotel-maps-url"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Google Maps Location Link
                </label>
                <input
                  id="hotel-maps-url"
                  type="url"
                  required
                  disabled={settingsLoading}
                  value={settingsForm.maps_url}
                  onChange={(e) =>
                    setSettingsForm((prev) => ({
                      ...prev,
                      maps_url: e.target.value,
                    }))
                  }
                  className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  size="md"
                  disabled={settingsLoading || settingsSaving}
                >
                  {settingsSaving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </section>
        ) : (
          <>
        {/* Heading & Compact Summary Line */}
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-sand pb-4">
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-wood-dark">
            Enquiries
          </h1>
          <p className="text-sm text-wood-medium">
            {stats.total} total &middot; {stats.NEW} new
          </p>
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-wood-medium absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder="Search by guest name or phone..."
              className="w-full bg-surface border border-sand pl-9 pr-3 py-2 text-sm text-wood-dark focus:outline-none focus:border-gold"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setPage(1);
              setStatusFilter(e.target.value);
            }}
            className="bg-surface border border-sand px-3 py-2 text-sm text-wood-dark focus:outline-none focus:border-gold"
          >
            <option value="ALL">All Statuses</option>
            {ENQUIRY_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <input
            type="date"
            aria-label="Filter by date"
            value={dateFilter}
            onChange={(e) => {
              setPage(1);
              setDateFilter(e.target.value);
            }}
            className="bg-surface border border-sand px-3 py-2 text-sm text-wood-dark focus:outline-none focus:border-gold"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 bg-beige border border-sand text-wood-dark text-sm"
          >
            {error}
          </div>
        )}

        {/* Enquiry Data Table */}
        <div className="bg-surface border border-sand overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-sand bg-beige/40 text-[11px] uppercase tracking-widest text-wood-medium">
                <th className="py-3 px-4 font-semibold">Guest Name</th>
                <th className="py-3 px-4 font-semibold">Phone</th>
                <th className="py-3 px-4 font-semibold">Preferred Suite</th>
                <th className="py-3 px-4 font-semibold">Guests</th>
                <th className="py-3 px-4 font-semibold">Check-in</th>
                <th className="py-3 px-4 font-semibold">Check-out</th>
                <th className="py-3 px-4 font-semibold">Enquiry Date</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold text-right">
                  View Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand text-sm">
              {loading ? (
                <tr>
                  <td
                    colSpan={9}
                    className="py-10 text-center text-wood-medium"
                  >
                    Loading enquiries...
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="py-10 text-center text-wood-medium"
                  >
                    No enquiries found.
                  </td>
                </tr>
              ) : (
                enquiries.map((item) => (
                  <tr key={item.id} className="hover:bg-ivory/60">
                    <td className="py-3 px-4 font-medium text-wood-dark">
                      {item.full_name}
                    </td>
                    <td className="py-3 px-4">
                      <a
                        href={`tel:${item.phone_number}`}
                        className="inline-flex items-center gap-1.5 text-gold hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{item.phone_number}</span>
                      </a>
                    </td>
                    <td className="py-3 px-4 text-wood-medium">
                      {item.preferred_suite}
                    </td>
                    <td className="py-3 px-4 text-wood-medium">
                      {item.guest_count ?? "Not specified"}
                    </td>
                    <td className="py-3 px-4 text-wood-medium">
                      {item.check_in}
                    </td>
                    <td className="py-3 px-4 text-wood-medium">
                      {item.check_out}
                    </td>
                    <td className="py-3 px-4 text-wood-medium">
                      {new Date(item.created_at).toLocaleDateString("en-IN")}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block text-[11px] uppercase tracking-wider font-medium px-2.5 py-0.5 border ${
                          STATUS_STYLE[item.status]
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openDetails(item)}
                        className="text-xs uppercase tracking-widest text-gold hover:text-gold-hover font-medium cursor-pointer"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between text-xs text-wood-medium">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="p-2 border border-sand bg-surface disabled:opacity-40 cursor-pointer"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="p-2 border border-sand bg-surface disabled:opacity-40 cursor-pointer"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
          </>
        )}
      </main>

      {/* Clean Side Panel for Enquiry Details */}
      {selectedEnquiry && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-wood-dark/40"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-ivory border-l border-sand w-full max-w-md h-full p-6 sm:p-8 flex flex-col justify-between overflow-y-auto shadow-lg">
            <div className="space-y-6">
              <div className="flex items-start justify-between border-b border-sand pb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-gold font-semibold">
                    Enquiry Details
                  </p>
                  <h2 className="font-serif text-2xl font-medium text-wood-dark mt-1">
                    {selectedEnquiry.full_name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(null)}
                  aria-label="Close details"
                  className="p-1.5 text-wood-medium hover:text-wood-dark cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <dl className="space-y-3 text-sm bg-surface border border-sand p-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-wood-medium">Phone</dt>
                  <dd>
                    <a
                      href={`tel:${selectedEnquiry.phone_number}`}
                      className="text-gold font-medium hover:underline"
                    >
                      {selectedEnquiry.phone_number}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-wood-medium">Preferred Suite</dt>
                  <dd className="text-wood-dark font-medium">
                    {selectedEnquiry.preferred_suite}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-wood-medium">Number of Guests</dt>
                  <dd>{selectedEnquiry.guest_count ?? "Not specified"}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-wood-medium">Check-in</dt>
                  <dd>{selectedEnquiry.check_in}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-wood-medium">Check-out</dt>
                  <dd>{selectedEnquiry.check_out}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-wood-medium">Additional Requirements</dt>
                  <dd className="text-wood-dark">
                    {selectedEnquiry.additional_requirements || "Not specified"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-wood-medium">Enquiry Date</dt>
                  <dd>
                    {new Date(selectedEnquiry.created_at).toLocaleDateString(
                      "en-IN"
                    )}
                  </dd>
                </div>
              </dl>

              <div className="space-y-1.5">
                <label
                  htmlFor="detail-status"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Status
                </label>
                <select
                  id="detail-status"
                  value={statusDraft}
                  onChange={(e) =>
                    setStatusDraft(e.target.value as EnquiryStatus)
                  }
                  className="w-full bg-surface border border-sand px-3 py-2 text-sm text-wood-dark focus:outline-none focus:border-gold"
                >
                  {ENQUIRY_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="detail-notes"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Admin Notes
                </label>
                <textarea
                  id="detail-notes"
                  rows={4}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Add internal notes..."
                  className="w-full bg-surface border border-sand px-3 py-2 text-sm text-wood-dark focus:outline-none focus:border-gold"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-sand flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleDelete(selectedEnquiry.id)}
                className="text-xs uppercase tracking-widest text-wood-medium hover:text-wood-dark cursor-pointer"
              >
                Delete
              </button>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedEnquiry(null)}
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleSaveDetails}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
