import { db } from "@/db";
import { products, savedRooms } from "@/db/schema";
import { PRODUCTS } from "@/data/catalog";
import { sql } from "drizzle-orm";

let seeded = false;

/** Idempotent catalogue sync — safe to call on every request. */
export async function ensureProducts() {
  if (seeded) return;
  await db
    .insert(products)
    .values(
      PRODUCTS.map((product) => ({
        id: product.id,
        name: product.name,
        brand: product.brand,
        category: product.category,
        price: product.price.toFixed(2),
        oldPrice: product.oldPrice ? product.oldPrice.toFixed(2) : null,
        rating: product.rating.toFixed(1),
        reviews: product.reviews,
        image: product.image,
        blurb: product.blurb,
        rooms: product.rooms,
        tags: product.tags,
        colors: product.colors,
        specs: product.specs,
        stock: product.stock,
      })),
    )
    .onConflictDoNothing();
  seeded = true;
}

export async function readProducts() {
  await ensureProducts();
  return db.select().from(products);
}

export async function saveRoomSelection(
  roomSlug: string,
  productIds: string[],
  total: number,
) {
  await ensureProducts();
  return db
    .insert(savedRooms)
    .values({
      roomSlug,
      productIds,
      total: total.toFixed(2),
    })
    .returning({ id: savedRooms.id });
}

export async function healthCheck() {
  const result = await db.execute(sql`select 1 as ok`);
  return result;
}
