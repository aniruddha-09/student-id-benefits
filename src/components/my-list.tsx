"use client";

import Link from "next/link";
import { byId } from "@/lib/benefits";
import { rupees, saving } from "@/lib/match";
import { changePick, togglePick, useSaved } from "@/lib/store";
import { Sticker } from "./sticker";

export function MyList() {
  const { picks } = useSaved();
  if (!picks.length) return null;
  const chosen = picks.map((pick) => ({ pick, benefit: byId(pick.id)! }));
  const total = chosen.reduce((sum, { pick, benefit }) => sum + saving(benefit, pick.spend), 0);
  const text = ["My student ID benefits", "", ...chosen.map(({ benefit }) => `${benefit.name}: ${benefit.get}, ${benefit.line}\n${benefit.claim}`)].join("\n");

  return (
    <section className="mine" id="my-list" aria-labelledby="my-list-title">
      <div className="mine-head">
        <h2 id="my-list-title">Your list</h2>
        <p>{total > 0 ? <><b>{rupees(total)}</b> saved a year, counting only what has a known price</> : "Type what you spend on travel to see what you save"}</p>
      </div>
      <ol>
        {chosen.map(({ pick, benefit }) => (
          <li key={pick.id} className={pick.done ? "done" : ""}>
            <Sticker benefit={benefit} />
            <div className="what">
              <h3><Link href={`/benefits/${benefit.id}`}>{benefit.name}</Link></h3>
              <p><b>{benefit.get}</b> {benefit.line}</p>
              <p className="bring">Bring: {benefit.bring.join(", ")}</p>
              {benefit.rate && (
                <label className="spend">{benefit.rate.ask}
                  <span>₹<input inputMode="numeric" maxLength={6} value={pick.spend || ""} onChange={(e) => changePick(pick.id, { spend: Number(e.target.value.replace(/\D/g, "")) })} /></span>
                </label>
              )}
              {saving(benefit, pick.spend) > 0 && <p className="saves">Saves {rupees(saving(benefit, pick.spend))} a year</p>}
            </div>
            <div className="acts">
              <a className="btn" href={benefit.claim} target="_blank" rel="noreferrer">Open site<span className="sr"> ({benefit.name}, opens a new tab)</span></a>
              <label className="tick"><input type="checkbox" checked={Boolean(pick.done)} onChange={(e) => changePick(pick.id, { done: e.target.checked })} />Done</label>
              <button type="button" className="link" onClick={() => togglePick(pick.id)}>Remove<span className="sr"> {benefit.name}</span></button>
            </div>
          </li>
        ))}
      </ol>
      <div className="share">
        <a className="btn" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Send on WhatsApp</a>
        <button type="button" className="link" onClick={() => window.print()}>Print</button>
      </div>
    </section>
  );
}
