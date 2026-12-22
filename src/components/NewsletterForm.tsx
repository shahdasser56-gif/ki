"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useShop } from "@/components/Providers";

export function NewsletterForm() {
  const { notify } = useShop();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!email.includes("@")) {
          notify("Please enter a valid email address");
          return;
        }
        setDone(true);
        notify("You are subscribed to the TECHVERSE newsletter");
      }}
      className="mt-5 flex items-center gap-2 rounded-full border border-line bg-white p-1.5"
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        aria-label="Email address"
        className="w-full bg-transparent px-3 py-1.5 text-[13px] text-ink outline-none placeholder:text-[#A7ACC2]"
      />
      <button
        type="submit"
        className="btn btn-primary shrink-0 rounded-full px-4 py-2 text-[12px]"
      >
        {done ? <Check className="h-3.5 w-3.5" /> : "Subscribe"}
      </button>
    </form>
  );
}
