"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Errors = Partial<Record<"name" | "phone" | "email" | "form", string>>;
type Inspiration = { title: string; src: string };

const TYPES = ["Kuchyň na míru", "Ostrůvek", "Vestavné skříně", "Celý interiér"];
const BUDGETS = ["do 250 tis.", "250–400 tis.", "400–600 tis.", "nad 600 tis.", "zatím nevím"];

function validate(d: FormData): Errors {
  const e: Errors = {};
  if (!String(d.get("name") || "").trim()) e.name = "Vyplňte prosím jméno.";
  const email = String(d.get("email") || "").trim();
  const phone = String(d.get("phone") || "").trim();
  if (!email && !phone) e.phone = "Uveďte telefon nebo e-mail.";
  if (email && !/^\S+@\S+\.\S+$/.test(email)) e.email = "E-mail nevypadá správně.";
  return e;
}

export default function InquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [liked, setLiked] = useState<Inspiration | null>(null);

  // fotka vybraná v galerii tlačítkem "Chci podobnou"
  useEffect(() => {
    const onLike = (e: Event) => { setLiked((e as CustomEvent<Inspiration>).detail); setState("idle"); };
    window.addEventListener("almo:inspirace", onLike);
    return () => window.removeEventListener("almo:inspirace", onLike);
  }, []);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const e = validate(data);
    setErrors(e);
    const bad = Object.keys(e)[0];
    if (bad) return form.querySelector<HTMLInputElement>(`[name="${bad}"]`)?.focus();
    setState("sending");
    try {
      const res = await fetch("/api/poptavka", { method: "POST", body: data });
      if (!res.ok) throw new Error();
      setState("done");
    } catch {
      setState("idle");
      setErrors({ form: "Odeslání se nepovedlo. Zavolejte nám prosím na +420 605 832 038." });
    }
  }

  if (state === "done") {
    return (
      <div className="form ok" role="status">
        <h3>Děkujeme, máme to.</h3>
        <p>Ozveme se vám a domluvíme termín konzultace.</p>
      </div>
    );
  }

  const field = (name: "name" | "phone" | "email", label: string, type: string, autoComplete: string) => (
    <label className="field">
      <input name={name} type={type} autoComplete={autoComplete} placeholder=" " aria-invalid={!!errors[name]} />
      <span>{label}</span>
      {errors[name] && <em className="err">{errors[name]}</em>}
    </label>
  );

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {liked && (
        <div className="liked">
          <span className="liked-img"><Image src={liked.src} alt="" fill sizes="64px" /></span>
          <p>Líbí se mi<strong>{liked.title}</strong></p>
          <button type="button" onClick={() => setLiked(null)} aria-label="Odebrat vybranou fotku">✕</button>
          <input type="hidden" name="inspiration" value={liked.title} />
        </div>
      )}

      <fieldset>
        <legend>Co plánujete?</legend>
        <div className="chips">
          {TYPES.map((t) => (
            <label key={t}><input type="checkbox" name="types" value={t} /><span>{t}</span></label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Rozpočet na nábytek</legend>
        <div className="chips">
          {BUDGETS.map((b) => (
            <label key={b}><input type="radio" name="budget" value={b} /><span>{b}</span></label>
          ))}
        </div>
      </fieldset>

      {field("name", "Jméno a příjmení", "text", "name")}
      <div className="row2">
        {field("phone", "Telefon", "tel", "tel")}
        {field("email", "E-mail", "email", "email")}
      </div>
      <label className="field">
        <textarea name="message" placeholder=" " />
        <span>Rozměry, styl, termín… (nepovinné)</span>
      </label>

      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="privacy-note">Údaje z formuláře použijeme jen k vyřízení vaší poptávky. Více v <a href="/ochrana-osobnich-udaju">zásadách ochrany osobních údajů</a>.</p>
      {errors.form && <em className="err" role="alert">{errors.form}</em>}

      <button className="send" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Odesílám…" : "Odeslat poptávku"} <span aria-hidden>→</span>
      </button>
    </form>
  );
}
