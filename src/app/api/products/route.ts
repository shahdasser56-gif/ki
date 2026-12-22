import { NextResponse } from "next/server";
import { PRODUCTS, CATEGORIES, BRANDS } from "@/data/catalog";
import { readProducts } from "@/db/seed";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const room = searchParams.get("room");
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();

  try {
    const rows = await readProducts();
    const mapped = rows.map((row) => ({
      id: row.id,
      name: row.name,
      brand: row.brand,
      category: row.category,
      price: Number(row.price),
      oldPrice: row.oldPrice ? Number(row.oldPrice) : undefined,
      rating: Number(row.rating),
      reviews: row.reviews,
      image: row.image,
      blurb: row.blurb,
      rooms: row.rooms ?? [],
      tags: row.tags ?? [],
      colors: row.colors ?? [],
      specs: row.specs ?? [],
      stock: row.stock ?? 0,
    }));

    const filtered = mapped.filter((product) => {
      if (room && !product.rooms.includes(room)) return false;
      if (
        query &&
        !`${product.name} ${product.brand} ${product.category}`
          .toLowerCase()
          .includes(query)
      )
        return false;
      return true;
    });

    return NextResponse.json({
      source: "postgresql",
      total: filtered.length,
      categories: CATEGORIES,
      brands: BRANDS,
      products: filtered,
    });
  } catch {
    // Database unavailable — fall back to the in-memory catalogue.
    const fallback = PRODUCTS.filter((product) => {
      if (room && !product.rooms.includes(room)) return false;
      if (
        query &&
        !`${product.name} ${product.brand} ${product.category}`
          .toLowerCase()
          .includes(query)
      )
        return false;
      return true;
    });

    return NextResponse.json({
      source: "catalogue",
      total: fallback.length,
      categories: CATEGORIES,
      brands: BRANDS,
      products: fallback,
    });
  }
}
