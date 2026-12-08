"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Divider } from "@/components/ui/divider";
import { Button, ButtonArrow } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import collaboratePhoto from "@/public/images/contact/collaborate.jpg";

const EMAIL = "melody@theflowerbunny.com";
const PHONE = "(949) 427-0468";

// Fields, labels, placeholders and options mirror her current (HoneyBook) form.
const INVESTMENT = ["$5,000 - $8,000", "$8,000 - $10,000", "$10,000 - $15,000", "$15,000+", "Open"];
const SOURCES = ["Google", "Facebook", "Instagram", "Zola", "Vendor Referral", "Client Referral", "Other", "Unknown"];

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "Could not send");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-canvas px-gutter pb-section text-ink">
      <div className="mx-auto max-w-screen-xl">
        <Divider className="mb-16 md:mb-24" />

        <div className="grid gap-16 md:grid-cols-12 md:gap-10">
          {/* Invitation + contact details */}
          <div className="md:col-span-6">
            {/* Copy is verbatim from theflowerbunny.com. */}
            <h2 className="whitespace-nowrap font-serif text-headline md:text-display">
              <Reveal inline className="inline-block">Let&rsquo;s</Reveal>{" "}
              <Reveal inline delay={0.12} className="inline-block italic">
                Collaborate
              </Reveal>
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 font-serif text-title italic text-bloom md:mt-8">
                I&rsquo;d love to hear what you&rsquo;re dreaming up!
              </p>
            </Reveal>

            {/* Arched photo, echoing the services windows */}
            <Reveal delay={0.25} className="mt-12 hidden md:block">
              <div className="relative isolate max-w-xs">
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 translate-x-3 -translate-y-3 rounded-t-full border border-ink/30"
                />
                <div className="relative isolate aspect-[2/3] transform-gpu overflow-hidden rounded-t-full bg-canvas-deep">
                  <Image
                    src={collaboratePhoto}
                    alt="Tropical arrangement of red anthurium, orange blooms and palm fronds"
                    fill
                    placeholder="blur"
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3} className="mt-12">
              <h3 className="font-sans text-eyebrow uppercase text-ink-soft">Contact Information</h3>
              <dl className="mt-5 space-y-2 font-sans text-body text-ink-soft md:text-body-lg md:text-ink">
                <div>
                  <dt className="inline">Email: </dt>
                  <dd className="inline">
                    <a href={`mailto:${EMAIL}`} className="underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-bloom">
                      {EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="inline">Phone: </dt>
                  <dd className="inline">
                    <a href="tel:+19494270468" className="underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-bloom">
                      {PHONE}
                    </a>
                  </dd>
                </div>
              </dl>
              <p className="mt-6 font-sans text-body text-ink-soft md:text-body-lg md:text-ink/85">
                Servicing Hawaii, Southern California &amp; Worldwide
              </p>
              <p className="mt-1 font-serif text-title italic">Open for travel!</p>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.15} className="md:col-span-6 md:col-start-7 md:pt-4">
            <form onSubmit={onSubmit} className="space-y-8" noValidate={false}>
              <div className="grid gap-8 sm:grid-cols-2">
                <Field label="Full Name" name="name" placeholder="First & Last Name" autoComplete="name" required />
                <Field label="Email" name="email" type="email" placeholder="flowers@gmail.com" autoComplete="email" required />
                <Field label="Phone Number" name="phone" type="tel" placeholder="888-888-8888" autoComplete="tel" required />
                <Field label="Event Date" name="date" type="date" />
                <Field label="Event Destination" name="destination" placeholder="Venue Name & Location" />
                <Field label="Estimated Investment" name="investment" options={INVESTMENT} />
                <Field label="Pinterest Link" name="pinterest" type="text" placeholder="www.pinterest.com/yourvisionboard" />
                <Field label="How Did You Find Us?" name="source" options={SOURCES} />
              </div>
              <Field
                label="Message"
                name="message"
                textarea
                placeholder="Include other helpful details on floral style preferences, color palette, theme, etc."
              />

              {/* Honeypot (hidden from people, tempting to bots) */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Website <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Button type="submit" size="lg" disabled={status === "sending"} className="w-full md:w-auto">
                  {status === "sending" ? "Sending" : "Send"}
                  <ButtonArrow />
                </Button>
                <p role="status" aria-live="polite" className="font-sans text-body text-ink-soft">
                  {status === "sent" && "Sent. Thank you!"}
                  {status === "error" && (
                    <>
                      {error} Please email{" "}
                      <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">{EMAIL}</a>.
                    </>
                  )}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  textarea?: boolean;
  /** Renders a dropdown with these options. */
  options?: string[];
};

const inputClass =
  "peer w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 font-sans text-body-lg text-ink transition-colors duration-500 ease-out-soft focus:border-ink focus:outline-none focus:ring-0 placeholder:text-ink-faint";

function Field({ label, name, type = "text", placeholder, autoComplete, required, textarea, options }: FieldProps) {
  const id = `contact-${name}`;
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="font-sans text-eyebrow uppercase text-ink-soft">
        {label}
        {required && <span aria-hidden className="text-bloom"> *</span>}
      </label>
      {textarea ? (
        <textarea id={id} name={name} required={required} rows={5} placeholder={placeholder} className={cn(inputClass, "resize-none")} />
      ) : options ? (
        <div className="relative">
          <select
            id={id}
            name={name}
            required={required}
            defaultValue=""
            className={cn(inputClass, "cursor-pointer appearance-none pr-8 invalid:text-ink-faint")}
          >
            <option value="" disabled>Select an option</option>
            {options.map((o) => (
              <option key={o} value={o} className="text-ink">{o}</option>
            ))}
          </select>
          <ChevronDown aria-hidden strokeWidth={1.25} className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
        </div>
      ) : (
        <input id={id} name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} required={required} className={inputClass} />
      )}
    </div>
  );
}
