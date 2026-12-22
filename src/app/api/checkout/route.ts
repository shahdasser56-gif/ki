import { NextResponse } from "next/server";
import { orders, orderItems } from "@/db/schema";
import { db } from "@/db";

export const dynamic = "force-dynamic";

type CheckoutItem = {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
};

export async function POST(request: Request) {
  let payload: {
    customer?: string;
    email?: string;
    address?: string;
    payment?: string;
    total?: number;
    items?: CheckoutItem[];
  };

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const items = Array.isArray(payload.items) ? payload.items : [];
  if (!payload.customer || !payload.email || !payload.address || items.length === 0) {
    return NextResponse.json(
      { error: "customer, email, address and at least one item are required" },
      { status: 400 },
    );
  }

  const total =
    typeof payload.total === "number"
      ? payload.total
      : items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const reference = `TV-${Date.now().toString(36).toUpperCase()}`;

  try {
    const [order] = await db
      .insert(orders)
      .values({
        reference,
        customer: payload.customer,
        email: payload.email,
        address: payload.address,
        total: total.toFixed(2),
        status: "confirmed",
      })
      .returning({ id: orders.id });

    await db.insert(orderItems).values(
      items.map((item) => ({
        orderId: order.id,
        productId: item.productId,
        name: item.name,
        unitPrice: Number(item.unitPrice).toFixed(2),
        quantity: item.quantity,
      })),
    );

    return NextResponse.json({
      ok: true,
      reference,
      persisted: true,
      total,
      items: items.length,
    });
  } catch {
    // Prototype mode: still confirm the simulated order without persistence.
    return NextResponse.json({
      ok: true,
      reference,
      persisted: false,
      total,
      items: items.length,
    });
  }
}
