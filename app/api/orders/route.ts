import { NextResponse } from "next/server";
import { orderSchema } from "@/lib/validation";
import { hasSupabaseServiceEnv } from "@/lib/supabase/env";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const formData = await request.formData();
  const input = orderSchema.safeParse({
    productId: formData.get("productId"),
    color: formData.get("color"),
    fabricOption: formData.get("fabricOption"),
    customerName: formData.get("customerName"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    details: formData.get("details") ?? "",
    paymentMethod: formData.get("paymentMethod")
  });

  if (!input.success) {
    return NextResponse.json({ error: "Invalid order", issues: input.error.flatten() }, { status: 400 });
  }

  if (!hasSupabaseServiceEnv()) {
    return NextResponse.json({ id: "demo-order", mode: "demo" }, { status: 201 });
  }

  const supabase = createAdminClient();
  const { data: product, error: productError } = await supabase
    .from("products")
    .select("id, title_fr, price_mad")
    .eq("id", input.data.productId)
    .single();

  if (productError || !product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  let paymentProofUrl: string | null = null;
  const proof = formData.get("paymentProof");

  if (proof instanceof File && proof.size > 0) {
    const extension = proof.name.split(".").pop() ?? "upload";
    const path = `proofs/${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from("payment-proofs").upload(path, proof, {
      contentType: proof.type || "application/octet-stream",
      upsert: false
    });

    if (!uploadError) {
      paymentProofUrl = path;
    }
  }

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      customer_name: input.data.customerName,
      phone: input.data.phone,
      city: input.data.city,
      details: input.data.details,
      payment_method: input.data.paymentMethod,
      payment_proof_url: paymentProofUrl,
      total_mad: product.price_mad,
      status: input.data.paymentMethod === "whatsapp" ? "new" : "pending_payment"
    })
    .select("id")
    .single();

  if (orderError || !order) {
    return NextResponse.json({ error: "Could not create order" }, { status: 500 });
  }

  const { error: itemError } = await supabase.from("order_items").insert({
    order_id: order.id,
    product_id: product.id,
    product_title: product.title_fr,
    color: input.data.color,
    fabric_option: input.data.fabricOption,
    quantity: 1,
    unit_price_mad: product.price_mad
  });

  if (itemError) {
    return NextResponse.json({ error: "Could not create order item" }, { status: 500 });
  }

  if (input.data.paymentMethod !== "whatsapp") {
    await supabase.from("payments").insert({
      order_id: order.id,
      method: input.data.paymentMethod,
      amount_mad: product.price_mad,
      proof_url: paymentProofUrl,
      status: "pending"
    });
  }

  return NextResponse.json({ id: order.id }, { status: 201 });
}
