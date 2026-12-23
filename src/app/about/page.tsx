import type { Metadata } from "next";
import { BENEFITS, CHECKED_ON } from "@/lib/benefits";

export const metadata: Metadata = { title: "About" };

export default function About() {
  const official = BENEFITS.filter((b) => b.source.by === "official").length;
  return (
    <article className="one text">
      <h1>About this site</h1>
      <p>Most students know one or two student discounts and miss the rest. Fill in a student ID card here and you see the ones that fit your age, your course and your city.</p>
      <h2>Where the offers come from</h2>
      <p>There are {BENEFITS.length} benefits, looked up on {CHECKED_ON}. {official} come from the company or government body itself, and {BENEFITS.length - official} come from news reports. Every benefit links to its source. Offers that had ended or could not be confirmed were left out.</p>
      <h2>How the saving is counted</h2>
      <p>Only benefits with a known normal price are added up. For travel discounts, the site uses the amount you type. Free software is not counted, because you may never have paid for it.</p>
      <h2>Your details</h2>
      <p>What you type stays in your browser. There is no sign-up and nothing is sent anywhere.</p>
      <h2>Who runs it</h2>
      <p>This is an independent student project. It is not connected to any of the companies listed, and it earns nothing from the links.</p>
      <p>Looking for government schemes and scholarships? Try <a href="https://haqdaar-zeta.vercel.app">Haqdaar</a>.</p>
    </article>
  );
}
