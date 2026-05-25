import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/supabase/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { productSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await request.formData();
  const input = productSchema.safeParse({
    slug: formData.get("slug"),
    title_fr: formData.get("title_fr"),
    title_ar: formData.get("title_ar"),
    price_mad: formData.get("price_mad"),
    category_id: formData.get("category_id") ?? "",
    description_fr: formData.get("description_fr"),
    description_ar: formData.get("description_ar"),
    embroidery_type_fr: formData.get("embroidery_type_fr"),
    embroidery_type_ar: formData.get("embroidery_type_ar"),
    production_time_days: formData.get("production_time_days"),
    available_colors: formData.get("available_colors"),
    fabric_options: formData.getAll("fabric_options"),
    tags: formData.get("tags") ?? "",
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on"
  });

  if (!input.success) {
    return NextResponse.json({ error: "Invalid product", issues: input.error.flatten() }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("products")
    .insert({
      ...input.data,
      category_id: input.data.category_id || null,
      available_colors: input.data.available_colors.split(",").map((value) => value.trim()).filter(Boolean),
      tags: input.data.tags.split(",").map((value) => value.trim()).filter(Boolean)
    })
    .select("id")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
