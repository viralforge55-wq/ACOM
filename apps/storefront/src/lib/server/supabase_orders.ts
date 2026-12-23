import { createClient } from "@supabase/supabase-js";
import type { OrderInput, OrderLineItem } from "@/lib/server/dropship_checkout";

export type OrderItemSnapshot = {
  slug: string;
  title: string;
  unitPriceInr: number;
  quantity: number;
  lineTotalInr: number;
};

export type SupabaseOrderInsert = {
  order_id: string;
  user_id: string | null;
  status: "Pending COD Confirm" | "PendingPayment";
  payment_method: "COD" | "PREPAID_RAZORPAY";
  items: OrderItemSnapshot[];
  subtotal_inr: number;
  shipping_inr: number;
  total_inr: number;
  customer_name: string;
  phone: string;
  email: string | null;
  address_line1: string;
  city: string;
  state: string;
  pincode: string;
  razorpay_order_id?: string | null;
};

function getSupabaseUrlAndAnonKey(): { url: string; anonKey: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

export function extractBearerToken(authorizationHeader: string | null | undefined): string | null {
  if (!authorizationHeader) return null;
  const trimmed = authorizationHeader.trim();
  if (!trimmed.toLowerCase().startsWith("bearer ")) return null;
  const token = trimmed.slice(7).trim();
  return token.length >= 16 ? token : null;
}

export function buildOrderRecord(params: {
  orderId: string;
  userId: string | null;
  status: "Pending COD Confirm" | "PendingPayment";
  data: OrderInput;
  lineItems: OrderLineItem[];
  shippingInr: number;
  totalInr: number;
  razorpayOrderId?: string | null;
}): SupabaseOrderInsert {
  const items: OrderItemSnapshot[] = params.lineItems.map((l) => ({
    slug: l.product.slug,
    title: l.product.title,
    unitPriceInr: l.product.priceInr,
    quantity: l.quantity,
    lineTotalInr: l.lineTotalInr,
  }));
  const subtotalInr = Math.max(0, params.totalInr - params.shippingInr);

  return {
    order_id: params.orderId,
    user_id: params.userId,
    status: params.status,
    payment_method: params.data.paymentMethod,
    items,
    subtotal_inr: subtotalInr,
    shipping_inr: params.shippingInr,
    total_inr: params.totalInr,
    customer_name: params.data.customerName,
    phone: params.data.phone,
    email: params.data.email || null,
    address_line1: params.data.addressLine1,
    city: params.data.city,
    state: params.data.state,
    pincode: params.data.pincode,
    razorpay_order_id: params.razorpayOrderId ?? null,
  };
}

/**
 * Verifies a user's Supabase JWT from the Authorization header.
 * Never trusts any client-supplied userId in the request body.
 */
export async function resolveAuthenticatedUser(
  authorizationHeader: string | null,
): Promise<{ userId: string; token: string } | null> {
  const token = extractBearerToken(authorizationHeader);
  const env = getSupabaseUrlAndAnonKey();
  if (!token || !env) return null;

  try {
    const client = createClient(env.url, env.anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await client.auth.getUser(token);
    if (error || !data.user?.id) return null;
    return { userId: data.user.id, token };
  } catch {
    return null;
  }
}

/**
 * Best-effort persistence into public.orders.
 * Uses SUPABASE_SERVICE_ROLE_KEY when present; otherwise works with
 * anon key + verified Bearer JWT (for logged-in users) or anon guest insert policy.
 * Never chains `.select()` so anon inserts succeed without SELECT permission.
 */
export async function saveOrderToSupabase(
  record: SupabaseOrderInsert,
  bearerToken?: string | null,
): Promise<boolean> {
  const env = getSupabaseUrlAndAnonKey();
  if (!env) return false;

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  try {
    const client = serviceRoleKey
      ? createClient(env.url, serviceRoleKey, {
          auth: { persistSession: false, autoRefreshToken: false },
        })
      : createClient(env.url, env.anonKey, {
          auth: { persistSession: false, autoRefreshToken: false },
          global: bearerToken
            ? { headers: { Authorization: `Bearer ${bearerToken}` } }
            : undefined,
        });

    const { error } = await client.from("orders").insert(record);
    return !error;
  } catch {
    return false;
  }
}

/**
 * Marks a verified Razorpay order as PAID server-side.
 * Requires SUPABASE_SERVICE_ROLE_KEY because client/anon UPDATE is blocked by RLS.
 */
export async function markOrderPaidInSupabase(params: {
  orderId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
}): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey || !params.orderId) return false;

  try {
    const client = createClient(url, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await client
      .from("orders")
      .update({
        status: "PAID",
        razorpay_order_id: params.razorpayOrderId,
        razorpay_payment_id: params.razorpayPaymentId,
      })
      .eq("order_id", params.orderId);
    return !error;
  } catch {
    return false;
  }
}
