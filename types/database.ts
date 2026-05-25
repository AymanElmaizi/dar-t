export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type OrderStatus =
  | "new"
  | "pending_payment"
  | "confirmed"
  | "in_progress"
  | "finished"
  | "delivered"
  | "cancelled";

export type CommentStatus = "pending" | "approved" | "rejected";

export type PaymentMethod = "cih" | "wakala" | "cod" | "online" | "whatsapp";

export type FabricOption = "client_fabric" | "dar_tarz_fabric";

export type Category = {
  id: string;
  slug: string;
  name_fr: string;
  name_ar: string;
  description_fr: string | null;
  description_ar: string | null;
  sort_order: number;
};

export type ProductImage = {
  id: string;
  product_id: string;
  url: string;
  alt_fr: string | null;
  alt_ar: string | null;
  sort_order: number;
};

export type Product = {
  id: string;
  category_id: string | null;
  slug: string;
  title_fr: string;
  title_ar: string;
  price_mad: number;
  description_fr: string;
  description_ar: string;
  embroidery_type_fr: string;
  embroidery_type_ar: string;
  production_time_days: number;
  available_colors: string[];
  fabric_options: FabricOption[];
  tags: string[];
  featured: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
  categories?: Category | null;
  product_images?: ProductImage[];
};

export type Order = {
  id: string;
  customer_name: string;
  phone: string;
  city: string;
  details: string | null;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_proof_url: string | null;
  total_mad: number;
  created_at: string;
  updated_at: string;
  order_items?: OrderItem[];
  payments?: Payment[];
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  product_title: string;
  color: string;
  fabric_option: FabricOption;
  quantity: number;
  unit_price_mad: number;
  product?: Product | null;
};

export type Payment = {
  id: string;
  order_id: string;
  method: PaymentMethod;
  status: "pending" | "received" | "failed" | "refunded";
  amount_mad: number;
  proof_url: string | null;
  created_at: string;
};

export type Comment = {
  id: string;
  product_id: string;
  name: string;
  body: string;
  status: CommentStatus;
  admin_reply: string | null;
  created_at: string;
  product?: Product | null;
};

export type AdminUser = {
  id: string;
  full_name: string | null;
  role: "admin" | "editor";
  active: boolean;
  created_at: string;
};
