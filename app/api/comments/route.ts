import { NextResponse } from "next/server";
import { commentSchema } from "@/lib/validation";
import { hasSupabaseServiceEnv } from "@/lib/supabase/env";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const body = await request.json();
  const input = commentSchema.safeParse(body);

  if (!input.success) {
    return NextResponse.json({ error: "Invalid comment", issues: input.error.flatten() }, { status: 400 });
  }

  if (!hasSupabaseServiceEnv()) {
    return NextResponse.json({ id: "demo-comment", status: "pending" }, { status: 201 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("comments")
    .insert({
      product_id: input.data.productId,
      name: input.data.name,
      body: input.data.body,
      status: "pending"
    })
    .select("id, status")
    .single();

  if (error) {
    return NextResponse.json({ error: "Could not create comment" }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
