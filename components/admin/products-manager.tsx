"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageUp, Save, Trash2 } from "lucide-react";
import type { Category, Product } from "@/types/database";

export function ProductsManager({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [items, setItems] = useState(products);
  const [message, setMessage] = useState<string | null>(null);

  async function create(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/admin/products", {
      method: "POST",
      body: new FormData(event.currentTarget)
    });

    setMessage(response.ok ? "Product saved. Refresh to see relational images." : "Could not save product.");
    if (response.ok) event.currentTarget.reset();
  }

  async function createCategory(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/admin/categories", {
      method: "POST",
      body: new FormData(event.currentTarget)
    });

    setMessage(response.ok ? "Category saved. Refresh to use it." : "Could not save category.");
    if (response.ok) event.currentTarget.reset();
  }

  async function remove(id: string) {
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setItems((current) => current.filter((item) => item.id !== id));
  }

  async function quickSave(product: Product, field: "price_mad" | "published" | "featured", value: number | boolean) {
    await fetch(`/api/admin/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value })
    });
    setItems((current) => current.map((item) => (item.id === product.id ? { ...item, [field]: value } : item)));
  }

  async function upload(event: React.ChangeEvent<HTMLInputElement>, productId: string) {
    const file = event.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.set("productId", productId);
    formData.set("file", file);
    const response = await fetch("/api/admin/uploads", { method: "POST", body: formData });
    setMessage(response.ok ? "Photo uploaded." : "Upload failed.");
  }

  return (
    <div className="grid gap-8">
      <form onSubmit={createCategory} className="moroccan-corners grid gap-3 border border-[color:var(--line)] bg-[color:var(--surface)] p-4 md:grid-cols-5">
        <AdminInput name="slug" label="Category slug" />
        <AdminInput name="name_fr" label="Name FR" />
        <AdminInput name="name_ar" label="Name AR" />
        <AdminInput name="sort_order" label="Sort" type="number" />
        <button className="moroccan-corners-sm min-h-11 self-end bg-[color:var(--text)] px-4 text-sm text-[color:var(--background)]">
          Add category
        </button>
        <input name="description_fr" placeholder="Description FR" className="field md:col-span-2" />
        <input name="description_ar" placeholder="Description AR" className="field md:col-span-3" />
      </form>

      <form onSubmit={create} className="moroccan-corners grid gap-4 border border-[color:var(--line)] bg-[color:var(--surface)] p-4 md:grid-cols-2 md:p-5">
        <AdminInput name="slug" label="Slug" />
        <AdminInput name="price_mad" label="Price MAD" type="number" />
        <AdminInput name="title_fr" label="Title FR" />
        <AdminInput name="title_ar" label="Title AR" />
        <label className="grid gap-2 text-sm">
          Category
          <select name="category_id" className="field">
            <option value="">None</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name_fr}
              </option>
            ))}
          </select>
        </label>
        <AdminInput name="production_time_days" label="Production days" type="number" />
        <AdminInput name="embroidery_type_fr" label="Embroidery type FR" />
        <AdminInput name="embroidery_type_ar" label="Embroidery type AR" />
        <AdminTextarea name="description_fr" label="Description FR" />
        <AdminTextarea name="description_ar" label="Description AR" />
        <AdminInput name="available_colors" label="Colors, comma separated" />
        <AdminInput name="tags" label="Tags, comma separated" />
        <div className="flex flex-wrap gap-4 text-sm md:col-span-2">
          <label className="flex items-center gap-2">
            <input name="fabric_options" type="checkbox" value="client_fabric" defaultChecked />
            Client fabric
          </label>
          <label className="flex items-center gap-2">
            <input name="fabric_options" type="checkbox" value="dar_tarz_fabric" defaultChecked />
            Dar Tarz fabric
          </label>
          <label className="flex items-center gap-2">
            <input name="featured" type="checkbox" />
            Featured
          </label>
          <label className="flex items-center gap-2">
            <input name="published" type="checkbox" defaultChecked />
            Published
          </label>
        </div>
        <button className="moroccan-corners inline-flex min-h-11 items-center justify-center gap-2 bg-[color:var(--text)] px-4 text-sm text-[color:var(--background)] md:col-span-2">
          <Save size={16} />
          Add product
        </button>
        {message ? <p className="text-sm text-[color:var(--muted)] md:col-span-2">{message}</p> : null}
      </form>

      <div className="grid gap-4">
        {items.map((product) => (
          <article key={product.id} className="moroccan-corners grid gap-4 border border-[color:var(--line)] bg-[color:var(--surface)] p-4 md:grid-cols-[96px_1fr_auto]">
            <div className="relative h-28 overflow-hidden bg-[color:var(--surface-muted)] moroccan-corners-sm md:h-24">
              {product.product_images?.[0] ? (
                <Image src={product.product_images[0].url} alt={product.title_fr} fill sizes="96px" className="object-cover" />
              ) : null}
            </div>
            <div className="min-w-0">
              <h3 className="font-serif-display text-3xl leading-none">{product.title_fr}</h3>
              <p className="text-sm text-[color:var(--muted)]">{product.slug}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  value={product.price_mad}
                  onChange={(event) => quickSave(product, "price_mad", Number(event.target.value))}
                  className="moroccan-corners-sm h-10 w-28 border border-[color:var(--line)] bg-[color:var(--background)] px-3 text-sm"
                />
                <label className="flex items-center gap-2 text-sm">
                  <input checked={product.published} onChange={(event) => quickSave(product, "published", event.target.checked)} type="checkbox" />
                  Published
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input checked={product.featured} onChange={(event) => quickSave(product, "featured", event.target.checked)} type="checkbox" />
                  Featured
                </label>
              </div>
              <ProductEditForm product={product} onSaved={(next) => setItems((current) => current.map((item) => (item.id === product.id ? { ...item, ...next } : item)))} />
            </div>
            <div className="flex gap-2 md:flex-col">
              <label className="tap-target moroccan-corners-sm grid cursor-pointer place-items-center border border-[color:var(--line)]">
                <ImageUp size={16} />
                <input type="file" accept="image/*" className="sr-only" onChange={(event) => upload(event, product.id)} />
              </label>
              <button className="tap-target moroccan-corners-sm border border-[color:var(--line)]" onClick={() => remove(product.id)} title="Delete">
                <Trash2 size={16} className="mx-auto" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProductEditForm({
  product,
  onSaved
}: {
  product: Product;
  onSaved: (next: Partial<Product>) => void;
}) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    const formData = new FormData(event.currentTarget);
    const payload = {
      title_fr: String(formData.get("title_fr")),
      title_ar: String(formData.get("title_ar")),
      description_fr: String(formData.get("description_fr")),
      description_ar: String(formData.get("description_ar")),
      embroidery_type_fr: String(formData.get("embroidery_type_fr")),
      embroidery_type_ar: String(formData.get("embroidery_type_ar")),
      production_time_days: Number(formData.get("production_time_days")),
      available_colors: String(formData.get("available_colors"))
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean),
      tags: String(formData.get("tags"))
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean)
    };

    const response = await fetch(`/api/admin/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    setSaving(false);

    if (response.ok) {
      onSaved(payload);
      setOpen(false);
    }
  }

  return (
    <details className="mt-4" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="cursor-pointer text-sm text-[color:var(--gold)]">Edit product details</summary>
      <form onSubmit={submit} className="mt-3 grid gap-3 md:grid-cols-2">
        <input name="title_fr" defaultValue={product.title_fr} className="field" />
        <input name="title_ar" defaultValue={product.title_ar} className="field" />
        <input name="embroidery_type_fr" defaultValue={product.embroidery_type_fr} className="field" />
        <input name="embroidery_type_ar" defaultValue={product.embroidery_type_ar} className="field" />
        <input name="production_time_days" defaultValue={product.production_time_days} type="number" className="field" />
        <input name="available_colors" defaultValue={product.available_colors.join(", ")} className="field" />
        <input name="tags" defaultValue={product.tags.join(", ")} className="field md:col-span-2" />
        <textarea name="description_fr" defaultValue={product.description_fr} rows={3} className="field resize-none md:col-span-2" />
        <textarea name="description_ar" defaultValue={product.description_ar} rows={3} className="field resize-none md:col-span-2" />
        <button className="moroccan-corners-sm min-h-10 bg-[color:var(--text)] px-4 text-sm text-[color:var(--background)] md:col-span-2">
          {saving ? "Saving..." : "Save edits"}
        </button>
      </form>
    </details>
  );
}

function AdminInput({ name, label, type = "text" }: { name: string; label: string; type?: string }) {
  return (
    <label className="grid gap-2 text-sm">
      {label}
      <input required name={name} type={type} className="field" />
    </label>
  );
}

function AdminTextarea({ name, label }: { name: string; label: string }) {
  return (
    <label className="grid gap-2 text-sm">
      {label}
      <textarea required name={name} rows={4} className="field resize-none" />
    </label>
  );
}
