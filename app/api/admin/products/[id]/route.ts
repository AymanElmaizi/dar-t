import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/supabase/auth";
import { createAdminClient } from "@/lib/supabase/admin";

type ProductRouteProps = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, { params }: ProductRouteProps) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  const allowed = [
    "title_fr",
    "title_ar",
    "price_mad",
    "description_fr",
    "description_ar",
    "embroidery_type_fr",
    "embroidery_type_ar",
    "production_time_days",
    "available_colors",
    "fabric_options",
    "tags",
    "featured",
    "published",
    "category_id"
  ];
  const payload = Object.fromEntries(Object.entries(body).filter(([key]) => allowed.includes(key)));

  const supabase = createAdminClient();
  const { error } = await supabase.from("products").update(payload).eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: ProductRouteProps) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const supabase = createAdminClient();
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
