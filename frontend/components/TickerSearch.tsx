"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function TickerSearch() {
  const [ticker, setTicker] = useState("");
  const router = useRouter();

  function submit(event: FormEvent) {
    event.preventDefault();
    const cleanTicker = ticker.trim().toUpperCase();
    if (!cleanTicker) return;
    router.push(`/research/${encodeURIComponent(cleanTicker)}`);
  }

  return (
    <form className="search" onSubmit={submit}>
      <input
        value={ticker}
        onChange={(event) => setTicker(event.target.value)}
        placeholder="Enter ticker, e.g. AAPL"
        aria-label="Stock ticker"
      />
      <button type="submit">Analyse Company</button>
    </form>
  );
}
