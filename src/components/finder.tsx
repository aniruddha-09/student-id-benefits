"use client";

import Link from "next/link";
import { BENEFITS, CATEGORIES, type Benefit, type Category } from "@/lib/benefits";
import { match, rupees, saving } from "@/lib/match";
import { isComplete } from "@/lib/profile";
import { clearAll, togglePick, useSaved, useToday } from "@/lib/store";
import { IdCard } from "./id-card";
import { MyList } from "./my-list";
import { Sticker } from "./sticker";

function Tile({ benefit, picked, today }: { benefit: Benefit; picked: boolean; today: string }) {
  const daysLeft = benefit.ends && today ? Math.round((Date.parse(benefit.ends) - Date.parse(today)) / 86400000) : null;
  return (
    <li className={picked ? "tile picked" : "tile"}>
      <button type="button" className="peel" aria-pressed={picked} aria-label={`Pick ${benefit.name}`} onClick={() => togglePick(benefit.id)}>
        <Sticker benefit={benefit} />
        <span aria-hidden="true">{picked ? "On your card" : "Pick"}</span>
      </button>
      <h3><Link href={`/benefits/${benefit.id}`}>{benefit.name}</Link></h3>
      <p className="get">{benefit.get}</p>
      <p className="line">{benefit.line}</p>
      {daysLeft !== null && <p className="ends">{daysLeft === 0 ? "Last day today" : `Ends in ${daysLeft} ${daysLeft === 1 ? "day" : "days"}`}</p>}
    </li>
  );
}

export function Finder() {
  const { profile, picks } = useSaved();
  const today = useToday();
  const all = BENEFITS.map((benefit) => ({ benefit, ...match(benefit, profile, today) }));
  const yes = all.filter((m) => m.fits === "yes");
  const email = all.filter((m) => m.fits === "email");
  const no = all.filter((m) => m.fits === "no");
  const total = picks.reduce((sum, p) => sum + saving(BENEFITS.find((b) => b.id === p.id)!, p.spend), 0);
  const isPicked = (id: string) => picks.some((p) => p.id === id);
  const first = profile.name?.trim().split(/\s+/)[0];
  const started = profile.level || profile.city || profile.email || profile.age;

  return (
    <div className="desk">
      <h1>See what your student ID gets you</h1>
      <div className="mat"><IdCard /></div>
      <div className="sheet">
        <p className="count" role="status">
          {isComplete(profile) ? <><b>{yes.length} benefits</b> for {first || "you"}. Pick the ones you want.</>
            : started ? <><b>{yes.length} benefits</b> so far. Finish the card to narrow it down.</>
            : <><b>{yes.length} benefits</b> for students in India. Fill in the card to see yours.</>}
        </p>

        {(Object.keys(CATEGORIES) as Category[]).map((category) => {
          const here = yes.filter((m) => m.benefit.category === category);
          return here.length > 0 && (
            <section key={category} aria-labelledby={`cat-${category}`}>
              <h2 id={`cat-${category}`}>{CATEGORIES[category]}</h2>
              <ul className="stickers">{here.map(({ benefit }) => <Tile key={benefit.id} benefit={benefit} picked={isPicked(benefit.id)} today={today} />)}</ul>
            </section>
          );
        })}

        {email.length > 0 && (
          <section aria-labelledby="need-email">
            <h2 id="need-email">If you get a college email</h2>
            <p className="tip">These accept only a school or college email. Ask your college office or IT department, because many colleges give one if you ask.</p>
            <ul className="stickers later">{email.map(({ benefit }) => <Tile key={benefit.id} benefit={benefit} picked={isPicked(benefit.id)} today={today} />)}</ul>
          </section>
        )}

        {picks.length > 0 && (
          <a className="bar" href="#my-list"><span><b>{picks.length} picked</b>{total > 0 && `, saving ${rupees(total)} a year`}</span><span>See your list</span></a>
        )}
        <MyList />

        {no.length > 0 && (
          <details className="nope">
            <summary>{no.length} that don&apos;t fit you</summary>
            <ul>{no.map(({ benefit, why }) => <li key={benefit.id}><Link href={`/benefits/${benefit.id}`}>{benefit.name}</Link><span>{why}</span></li>)}</ul>
          </details>
        )}
        {(started || picks.length > 0) && <button type="button" className="link clear" onClick={clearAll}>Clear my card and list</button>}
      </div>
    </div>
  );
}
