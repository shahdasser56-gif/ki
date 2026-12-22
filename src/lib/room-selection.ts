"use client";

import { useEffect, useState } from "react";
import { PRODUCTS } from "@/data/catalog";
import { staticDemo } from "./deployment";

type Selection = Record<string, number>;

export function useRoomSelection(slug: string, notify: (message: string) => void) {
  const [selection, setSelection] = useState<Selection>({});
  const key = `techverse.room.v1.${slug}`;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "{}") as Selection;
      setSelection(Object.fromEntries(Object.entries(saved).filter(([id, qty]) =>
        PRODUCTS.some((p) => p.id === id) && Number.isInteger(qty) && qty > 0 && qty <= 99
      )));
    } catch {
      setSelection({});
    }
  }, [key]);

  async function saveRoom() {
    try {
      localStorage.setItem(key, JSON.stringify(selection));
    } catch {
      notify("This browser could not save your room.");
      return;
    }
    if (!staticDemo) {
      const total = PRODUCTS.reduce((sum, p) => sum + p.price * (selection[p.id] || 0), 0);
      try {
        await fetch("/api/saved-rooms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ roomSlug: slug, productIds: Object.keys(selection), total }),
        });
      } catch {
        // This browser already has a copy.
      }
    }
    notify("Room saved. Your selection will be here when you return.");
  }
  return { selection, setSelection, saveRoom };
}
