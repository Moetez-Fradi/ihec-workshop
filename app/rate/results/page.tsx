"use client";
import { useState } from "react";
import type { Rating } from "@/lib/store";

export default function RatingsPage() {
  const [key, setKey] = useState("");
  const [ratings, setRatings] = useState<Rating[] | null>(null);
  const [problem, setProblem] = useState<string | null>(null);

  async function load(e?: React.FormEvent) {
    e?.preventDefault();
    setProblem(null);
    try {
      const res = await fetch("/api/rating", { headers: { "x-host-key": key }, cache: "no-store" });
      const body = await res.json();
      if (res.ok) setRatings(body.ratings);
      else setProblem(body.error ?? "Couldn't load the ratings");
    } catch {
      setProblem("Can't reach the server");
    }
  }

  if (!ratings) {
    return (
      <form onSubmit={load} className="card mx-auto max-w-sm space-y-3">
        <h1 className="text-xl font-bold">Ratings (admin)</h1>
        <input type="password" className="field" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Presenter key" aria-label="Presenter key" />
        <button className="btn" disabled={!key}>Show ratings</button>
        {problem && <p role="alert" className="text-amber">{problem}</p>}
      </form>
    );
  }

  const average = ratings.length ? ratings.reduce((sum, r) => sum + r.stars, 0) / ratings.length : 0;

  return (
    <div className="mx-auto max-w-md">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">
          {ratings.length} {ratings.length === 1 ? "rating" : "ratings"}
          {ratings.length > 0 && <span className="text-mint"> · average {average.toFixed(1)}</span>}
        </h1>
        <button type="button" className="btn-ghost" onClick={() => load()}>Refresh</button>
      </div>
      {problem && <p role="alert" className="mb-3 text-amber">{problem}</p>}
      <ul className="space-y-2">
        {ratings.map((r, i) => (
          <li key={`${r.at}-${i}`} className="card flex justify-between gap-3 !py-3">
            <span className="text-amber" aria-label={`${r.stars} of 5 stars`}>
              {"★".repeat(r.stars)}<span className="text-line">{"★".repeat(5 - r.stars)}</span>
            </span>
            <time className="text-sm text-mute" dateTime={r.at}>{new Date(r.at).toLocaleString()}</time>
          </li>
        ))}
      </ul>
    </div>
  );
}
