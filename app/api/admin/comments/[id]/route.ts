import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/supabase/auth";
import { createAdminClient } from "@/lib/supabase/admin";

type CommentRouteProps = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, { params }: CommentRouteProps) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  const payload: Record<string, string> = {};

  if (["pending", "approved", "rejected"].includes(body.status)) payload.status = body.status;
  if (typeof body.admin_reply === "string") payload.admin_reply = body.admin_reply;

  const supabase = createAdminClient();
  const { error } = await supabase.from("comments").update(payload).eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: CommentRouteProps) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const supabase = createAdminClient();
  const { error } = await supabase.from("comments").delete().eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
