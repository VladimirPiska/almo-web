// Příjem poptávky. Zatím jen validuje a loguje — doplňte odeslání e-mailu
// (např. Resend přes Vercel Marketplace) v místě označeném TODO.
export async function POST(req: Request) {
  const d = await req.formData();
  if (d.get("company")) return Response.json({ ok: true }); // honeypot – bot

  const lead = {
    name: String(d.get("name") || "").trim().slice(0, 200),
    phone: String(d.get("phone") || "").trim().slice(0, 50),
    email: String(d.get("email") || "").trim().slice(0, 200),
    budget: String(d.get("budget") || "").slice(0, 50),
    message: String(d.get("message") || "").slice(0, 3000),
    types: d.getAll("types").map(String).join(", ").slice(0, 200),
    inspiration: String(d.get("inspiration") || "").slice(0, 100),
  };
  if (!lead.name || (!lead.phone && !lead.email)) {
    return Response.json({ ok: false }, { status: 400 });
  }

  // TODO: odeslat na info@almointerier.cz
  console.log("Nová poptávka", lead);
  return Response.json({ ok: true });
}
