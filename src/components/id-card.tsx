"use client";

import { byId } from "@/lib/benefits";
import { CITIES, isAge, isComplete, LEVELS, type City, type Level } from "@/lib/profile";
import { setProfile, togglePick, useSaved } from "@/lib/store";
import { Sticker } from "./sticker";

export function IdCard() {
  const { profile, picks } = useSaved();
  const badAge = profile.age !== undefined && !isAge(profile.age);
  const size = picks.length > 18 ? "small" : picks.length > 8 ? "medium" : "";

  return (
    <div className="hang">
      <div className="lanyard" aria-hidden="true"><i /></div>
      <form className="card" onSubmit={(e) => e.preventDefault()} aria-label="Your student ID card">
        <div className="band"><i className="slot" aria-hidden="true" /><b>Student ID</b><span>{isComplete(profile) ? "All set" : "Fill me in"}</span></div>
        <div className="who">
          <svg className="photo" viewBox="0 0 80 96" aria-hidden="true"><path fill="#8fd0ff" d="M0 0h80v96H0z" /><path fill="#12263a" d="M8 96q0-30 32-30t32 30zM20 38q-2-26 21-26t20 27z" /><path fill="#c98a5e" d="M25 34q3-9 16-9 13 0 15 9 1 26-16 29-16-3-15-29zM33 58h15v12q-7 6-15 0z" /><path fill="#ff5636" d="M24 69l16 12 17-12 5 3-6 24H25l-7-22z" /></svg>
          <div>
            <label htmlFor="name">Name <small>optional</small></label>
            <input id="name" maxLength={24} autoComplete="off" value={profile.name ?? ""} onChange={(e) => setProfile({ name: e.target.value })} />
            <label htmlFor="age">Age</label>
            <input id="age" className="age" inputMode="numeric" maxLength={2} autoComplete="off" value={profile.age ?? ""} aria-invalid={badAge} aria-describedby={badAge ? "age-help" : undefined}
              onChange={(e) => { const digits = e.target.value.replace(/\D/g, ""); setProfile({ age: digits ? Number(digits) : undefined }); }} />
            {badAge && <small id="age-help" className="help">Between 10 and 70</small>}
          </div>
        </div>
        <label htmlFor="level">Studying in</label>
        <select id="level" value={profile.level ?? ""} onChange={(e) => setProfile({ level: (e.target.value || undefined) as Level })}>
          <option value="">Choose</option>
          {Object.entries(LEVELS).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
        </select>
        <label htmlFor="city">City</label>
        <select id="city" value={profile.city ?? ""} onChange={(e) => setProfile({ city: (e.target.value || undefined) as City })}>
          <option value="">Choose</option>
          {Object.entries(CITIES).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
        </select>
        <fieldset>
          <legend>Did your college give you an email address?</legend>
          {(["yes", "no"] as const).map((v) => (
            <label key={v}><input type="radio" name="email" checked={profile.email === v} onChange={() => setProfile({ email: v })} /><span>{v === "yes" ? "Yes" : "No"}</span></label>
          ))}
        </fieldset>
        <div className={`stuck ${size}`}>
          {picks.length === 0 && <p>The benefits you pick stick here</p>}
          {picks.map(({ id }) => {
            const benefit = byId(id)!;
            return <button key={id} type="button" title={`Take off ${benefit.name}`} aria-label={`Take off ${benefit.name}`} onClick={() => togglePick(id)}><Sticker benefit={benefit} /></button>;
          })}
        </div>
      </form>
    </div>
  );
}
