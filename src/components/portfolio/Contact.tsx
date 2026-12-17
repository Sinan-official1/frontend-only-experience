import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { contact, serviceOptions } from "@/content/portfolio";
import { Section, btnPrimary } from "./ui";

export type ContactPrefill = { option: string; message: string; nonce: number };

const field =
  "mt-1.5 w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-hidden transition focus:border-primary focus:ring-3 focus:ring-primary/20";

export function buildMailto(v: { name: string; email: string; type: string; message: string }) {
  const subject = `${v.type} inquiry from ${v.name}`;
  const body = `Name: ${v.name}\nEmail: ${v.email}\nService / Opportunity: ${v.type}\n\n${v.message}`;
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact({ prefill }: { prefill: ContactPrefill | null }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setType(prefill.option);
    setMessage(prefill.message);
    setSent(false);
  }, [prefill]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.location.href = buildMailto({
      name: name.trim(),
      email: email.trim(),
      type,
      message: message.trim(),
    });
    setSent(true);
  }

  return (
    <Section
      id="contact"
      tone="card"
      eyebrow="Contact"
      title="Let's Talk About Your Growth"
      intro="Tell me what you need. Hiring for a role, or looking for help with a campaign? Either way, start here."
    >
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <ul className="space-y-4 text-sm">
          <li className="flex items-center gap-4 rounded-2xl border border-border bg-background p-4">
            <MapPin className="size-5 shrink-0 text-primary" />
            <span className="min-w-0">{contact.location}</span>
          </li>
          <li className="flex items-center gap-4 rounded-2xl border border-border bg-background p-4">
            <Mail className="size-5 shrink-0 text-primary" />
            <a href={`mailto:${contact.email}`} className="min-w-0 break-all hover:text-primary">
              {contact.email}
            </a>
          </li>
          <li className="flex items-center gap-4 rounded-2xl border border-border bg-background p-4">
            <Phone className="size-5 shrink-0 text-primary" />
            <a href={contact.phoneHref} className="min-w-0 tabular-nums hover:text-primary">
              {contact.phone}
            </a>
          </li>
          <li className="flex items-center gap-4 rounded-2xl border border-border bg-background p-4">
            <Linkedin className="size-5 shrink-0 text-primary" />
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="min-w-0 break-all hover:text-primary"
            >
              {contact.linkedinLabel}
            </a>
          </li>
        </ul>

        <div className="rounded-3xl border border-border bg-background p-6 shadow-card sm:p-8">
          {sent ? (
            <div role="status" className="flex flex-col items-start gap-4 py-6">
              <CheckCircle2 className="size-12 text-primary" />
              <h3 className="text-2xl font-bold">Almost there, {name.trim() || "friend"}.</h3>
              <p className="text-muted-foreground">
                Your email app has opened with your message ready to go. Press send there to
                deliver it. If nothing opened, write to{" "}
                <a className="font-medium text-primary" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                .
              </p>
              <button
                type="button"
                className="text-sm font-semibold text-primary hover:text-primary-deep"
                onClick={() => setSent(false)}
              >
                Edit message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Name
                <input
                  className={field}
                  required
                  maxLength={100}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="text-sm font-medium">
                Email
                <input
                  className={field}
                  type="email"
                  required
                  maxLength={255}
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Service / Opportunity Type
                <select
                  className={field}
                  required
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {serviceOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Message
                <textarea
                  className={field + " min-h-36 resize-y"}
                  required
                  maxLength={1500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>
              <div className="sm:col-span-2">
                <button type="submit" className={btnPrimary}>
                  Send Message <Send className="size-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-display text-lg font-extrabold">
          Sinan<span className="text-amber">.</span>
        </p>
        <p className="text-ink-foreground/70">
          Sinan's digital marketing portfolio • Trained at Web Marketing Academy (WMA India),
          Indiranagar, Bengaluru
        </p>
      </div>
    </footer>
  );
}
