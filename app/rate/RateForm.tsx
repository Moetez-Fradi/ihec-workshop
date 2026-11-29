"use client";
import { useState } from "react";

function deviceId() {
  const fresh = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
  try {
    const id = localStorage.getItem("p2p:voter") ?? fresh();
    localStorage.setItem("p2p:voter", id);
    return id;
  } catch {
    return fresh();
  }
}

const screen = "fixed inset-0 flex flex-col items-center justify-center bg-[#008FD1] px-4 text-center text-white";

export function RateForm() {
  const [stars, setStars] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [problem, setProblem] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setProblem(null);
    try {
      const res = await fetch("/api/rating", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voter: deviceId(), stars }),
      });
      if (res.ok) {
        setStatus("sent");
        return;
      }
      setProblem((await res.json()).error ?? "Your rating wasn't saved. Try again.");
    } catch {
      setProblem("Your rating wasn't saved. Check your connection and try again.");
    }
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div className={screen} role="status">
        <h1 className="text-4xl font-bold">Thank you!</h1>
        <p className="mt-3 text-white/80">Your rating was saved.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={screen}>
      <fieldset>
        <legend className="mx-auto text-4xl font-bold">Rate us</legend>
        <div className="mt-6 flex justify-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer rounded-lg px-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-white">
              <input type="radio" name="stars" value={n} checked={stars === n} onChange={() => setStars(n)} className="sr-only" aria-label={`${n} ${n === 1 ? "star" : "stars"}`} />
              <span aria-hidden className={`text-5xl transition-colors ${n <= stars ? "text-amber" : "text-white/35"}`}>★</span>
            </label>
          ))}
        </div>
      </fieldset>
      <button className="btn mt-8 !bg-white !text-[#008FD1]" disabled={!stars || status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit"}
      </button>
      {problem && <p role="alert" className="mt-4 font-semibold">{problem}</p>}
    </form>
  );
}
