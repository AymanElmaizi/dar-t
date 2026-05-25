import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/supabase/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await request.formData();
  const payload = {
    slug: String(formData.get("slug") ?? ""),
    name_fr: String(formData.get("name_fr") ?? ""),
    name_ar: String(formData.get("name_ar") ?? ""),
    description_fr: String(formData.get("description_fr") ?? ""),
    description_ar: String(formData.get("description_ar") ?? ""),
    sort_order: Number(formData.get("sort_order") ?? 99)
  };

  if (!payload.slug || !payload.name_fr || !payload.name_ar) {
    return NextResponse.json({ error: "Missing category fields" }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase.from("categories").insert(payload).select("id").single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
