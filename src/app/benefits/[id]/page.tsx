import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PickButton } from "@/components/pick-button";
import { Sticker } from "@/components/sticker";
import { BENEFITS, byId, CHECKED_ON } from "@/lib/benefits";
import { CITIES } from "@/lib/profile";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => BENEFITS.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const benefit = byId((await params).id);
  return benefit ? { title: benefit.name, description: `${benefit.name} for students: ${benefit.get} ${benefit.line}. What to bring and how to get it.` } : {};
}

export default async function BenefitPage({ params }: Props) {
  const benefit = byId((await params).id);
  if (!benefit) notFound();
  const { minAge, maxAge, levels, cities } = benefit;
  const age = minAge && maxAge ? `${minAge} to ${maxAge}` : minAge ? `${minAge} or older` : maxAge ? `Up to ${maxAge}` : null;
  const study = !levels ? "School and college students" : levels.includes("school") ? (levels.includes("college") ? "Students up to graduation" : "Students up to class 12") : "College students";

  return (
    <article className="one">
      <div className="one-head">
        <Sticker benefit={benefit} />
        <div>
          <h1>{benefit.name}</h1>
          <p className="get">{benefit.get}</p>
          <p>{benefit.line}</p>
          <div className="row"><a className="btn" href={benefit.claim} target="_blank" rel="noreferrer">Open the official site</a><PickButton id={benefit.id} /></div>
        </div>
      </div>
      <div className="cols">
        <section><h2>How to get it</h2><ol className="steps">{benefit.steps.map((s) => <li key={s}>{s}</li>)}</ol></section>
        <div>
          <section><h2>What to bring</h2><ul>{benefit.bring.map((s) => <li key={s}>{s}</li>)}</ul></section>
          <section><h2>Who can get it</h2><ul><li>{study}</li>{age && <li>Age: {age}</li>}{cities && <li>{cities.map((c) => CITIES[c]).join(", ")}</li>}{benefit.proof === "email" && <li>You need a school or college email</li>}</ul></section>
          <section><h2>Before you apply</h2><ul>{benefit.catches.map((s) => <li key={s}>{s}</li>)}</ul></section>
        </div>
      </div>
      <p className="src">Looked up on {CHECKED_ON}. {benefit.source.by === "official" ? "From the provider" : "From a news report"}: <a href={benefit.source.url} target="_blank" rel="noreferrer">{benefit.source.name}</a>. Offers change, so check the price before you pay.</p>
      <Link href="/">See all benefits</Link>
    </article>
  );
}
