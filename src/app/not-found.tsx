import Link from "next/link";

export default function NotFound() {
  return <article className="one text"><h1>This page isn&apos;t here</h1><p>The benefit may have ended or the link may be wrong.</p><Link className="btn" href="/">See all benefits</Link></article>;
}
