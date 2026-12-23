"use client";

import { togglePick, useSaved } from "@/lib/store";

export function PickButton({ id }: { id: string }) {
  const picked = useSaved().picks.some((p) => p.id === id);
  return <button type="button" className="btn quiet" aria-pressed={picked} onClick={() => togglePick(id)}>{picked ? "Take off my card" : "Add to my card"}</button>;
}
