import { z } from "zod";

export const orderSchema = z.object({
  productId: z.string().uuid().or(z.string().min(3)),
  color: z.string().min(2).max(80),
  fabricOption: z.enum(["client_fabric", "dar_tarz_fabric"]),
  customerName: z.string().min(2).max(120),
  phone: z.string().min(8).max(30),
  city: z.string().min(2).max(80),
  details: z.string().max(1000).optional().default(""),
  paymentMethod: z.enum(["cih", "wakala", "cod", "online", "whatsapp"])
});

export const commentSchema = z.object({
  productId: z.string().min(3),
  name: z.string().min(2).max(80),
  body: z.string().min(6).max(800)
});

export const productSchema = z.object({
  slug: z.string().min(3).max(120).regex(/^[a-z0-9-]+$/),
  title_fr: z.string().min(2),
  title_ar: z.string().min(2),
  price_mad: z.coerce.number().min(0),
  category_id: z.string().uuid().optional().or(z.literal("")),
  description_fr: z.string().min(10),
  description_ar: z.string().min(10),
  embroidery_type_fr: z.string().min(2),
  embroidery_type_ar: z.string().min(2),
  production_time_days: z.coerce.number().min(1).max(120),
  available_colors: z.string().min(2),
  fabric_options: z.array(z.enum(["client_fabric", "dar_tarz_fabric"])).min(1),
  tags: z.string().optional().default(""),
  featured: z.coerce.boolean().default(false),
  published: z.coerce.boolean().default(true)
});

export type OrderInput = z.infer<typeof orderSchema>;
export type CommentInput = z.infer<typeof commentSchema>;
export type ProductInput = z.infer<typeof productSchema>;
