"use client";

import { useState } from "react";
import { orderStatuses } from "@/lib/constants";
import type { OrderStatus } from "@/types/database";

export function OrderStatusSelect({ orderId, status }: { orderId: string; status: OrderStatus }) {
  const [value, setValue] = useState(status);
  const [saving, setSaving] = useState(false);

  async function update(next: OrderStatus) {
    setValue(next);
    setSaving(true);
    await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next })
    });
    setSaving(false);
  }

  return (
    <select
      value={value}
      onChange={(event) => update(event.target.value as OrderStatus)}
      className="moroccan-corners-sm min-h-10 border border-[color:var(--line)] bg-[color:var(--background)] px-3 text-sm"
      aria-label={saving ? "Saving order status" : "Order status"}
    >
      {orderStatuses.map((item) => (
        <option key={item} value={item}>
          {item.replace("_", " ")}
        </option>
      ))}
    </select>
  );
}
