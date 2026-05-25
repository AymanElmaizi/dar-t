import type { Category, Comment, Order, Product } from "@/types/database";
import { sampleCategories, sampleComments, sampleProducts } from "@/lib/sample-data";
import { hasSupabaseServiceEnv } from "@/lib/supabase/env";
import { createAdminClient } from "@/lib/supabase/admin";

export async function getCategories(): Promise<Category[]> {
  if (!hasSupabaseServiceEnv()) return sampleCategories;

  const supabase = createAdminClient();
  const { data, error } = await supabase.from("categories").select("*").order("sort_order");

  if (error || !data) return sampleCategories;
  return data as Category[];
}

export async function getProducts(options?: {
  featured?: boolean;
  category?: string;
  tag?: string;
  includeUnpublished?: boolean;
}): Promise<Product[]> {
  if (!hasSupabaseServiceEnv()) {
    return sampleProducts.filter((product) => {
      if (options?.featured && !product.featured) return false;
      if (options?.category && product.categories?.slug !== options.category) return false;
      if (options?.tag && !product.tags.includes(options.tag)) return false;
      return options?.includeUnpublished ? true : product.published;
    });
  }

  const supabase = createAdminClient();
  let query = supabase
    .from("products")
    .select("*, categories(*), product_images(*)")
    .order("created_at", { ascending: false });

  if (!options?.includeUnpublished) query = query.eq("published", true);
  if (options?.featured) query = query.eq("featured", true);
  if (options?.tag) query = query.contains("tags", [options.tag]);

  const { data, error } = await query;
  if (error || !data) return sampleProducts;

  let products = data as Product[];
  if (options?.category) {
    products = products.filter((product) => product.categories?.slug === options.category);
  }

  return products.map((product) => ({
    ...product,
    product_images: product.product_images?.sort((a, b) => a.sort_order - b.sort_order) ?? []
  }));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!hasSupabaseServiceEnv()) {
    return sampleProducts.find((product) => product.slug === slug && product.published) ?? null;
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, categories(*), product_images(*)")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error || !data) return sampleProducts.find((product) => product.slug === slug) ?? null;

  return {
    ...(data as Product),
    product_images: ((data as Product).product_images ?? []).sort((a, b) => a.sort_order - b.sort_order)
  };
}

export async function getApprovedComments(productId: string): Promise<Comment[]> {
  if (!hasSupabaseServiceEnv()) {
    return sampleComments.filter((comment) => comment.product_id === productId && comment.status === "approved");
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .eq("product_id", productId)
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as Comment[];
}

export async function getRelatedProducts(product: Product): Promise<Product[]> {
  const products = await getProducts();
  return products
    .filter((candidate) => candidate.id !== product.id)
    .filter((candidate) => candidate.category_id === product.category_id || candidate.tags.some((tag) => product.tags.includes(tag)))
    .slice(0, 3);
}

export async function getAdminOrders(): Promise<Order[]> {
  if (!hasSupabaseServiceEnv()) return [];

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*), payments(*)")
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as Order[];
}

export async function getAdminComments(): Promise<Comment[]> {
  if (!hasSupabaseServiceEnv()) return [];

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("comments")
    .select("*, product:products(*)")
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as Comment[];
}

export async function getStats() {
  const orders = await getAdminOrders();
  const products = await getProducts({ includeUnpublished: true });
  const comments = await getAdminComments();

  const ordersByStatus = orders.reduce<Record<string, number>>((acc, order) => {
    acc[order.status] = (acc[order.status] ?? 0) + 1;
    return acc;
  }, {});

  const categoryCount = products.reduce<Record<string, number>>((acc, product) => {
    const label = product.categories?.name_fr ?? "Sans catégorie";
    acc[label] = (acc[label] ?? 0) + 1;
    return acc;
  }, {});

  const monthlyRevenue = orders.reduce<Record<string, number>>((acc, order) => {
    if (order.status === "cancelled") return acc;
    const month = new Date(order.created_at).toISOString().slice(0, 7);
    acc[month] = (acc[month] ?? 0) + order.total_mad;
    return acc;
  }, {});

  return {
    totalOrders: orders.length,
    newOrders: orders.filter((order) => order.status === "new").length,
    estimatedRevenue: orders
      .filter((order) => order.status !== "cancelled")
      .reduce((total, order) => total + order.total_mad, 0),
    pendingComments: comments.filter((comment) => comment.status === "pending").length,
    pendingPayments: orders.filter((order) => order.status === "pending_payment").length,
    ordersByStatus,
    topCategories: Object.entries(categoryCount).sort((a, b) => b[1] - a[1]).slice(0, 5),
    revenueByMonth: Object.entries(monthlyRevenue).sort(([a], [b]) => a.localeCompare(b)).slice(-6),
    mostRequested: products.find((product) => product.tags.includes("most-requested")) ?? products[0] ?? null,
    recentActivity: [
      ...orders.slice(0, 4).map((order) => ({
        id: order.id,
        label: `Commande ${order.customer_name}`,
        date: order.created_at,
        type: "order"
      })),
      ...comments.slice(0, 4).map((comment) => ({
        id: comment.id,
        label: `Commentaire ${comment.name}`,
        date: comment.created_at,
        type: "comment"
      }))
    ]
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))
      .slice(0, 6)
  };
}
