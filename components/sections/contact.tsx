"use client";

import Image from "next/image";
import Script from "next/script";
import { Reveal } from "@/components/ui/reveal";
import { Divider } from "@/components/ui/divider";
import collaboratePhoto from "@/public/images/contact/collaborate.jpg";

const EMAIL = "melody@theflowerbunny.com";
const PHONE = "(949) 427-0468";

// Her HoneyBook contact form (the same embed her previous site used).
const HB_PID = "66caae8641dc5d002c690018";
const HB_FORM = `hb-p-${HB_PID}-5`;

export function Contact() {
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

          {/* Form: HoneyBook renders it into this element */}
          <Reveal delay={0.15} className="md:col-span-6 md:col-start-7 md:pt-4">
            <div className={HB_FORM} style={{ width: "100%" }} />
            <img
              height={1}
              width={1}
              style={{ display: "none" }}
              alt=""
              src={`https://www.honeybook.com/p.png?pid=${HB_PID}`}
            />
          </Reveal>
        </div>
      </div>
      <Script id="honeybook" strategy="afterInteractive">
        {`(function(h,b,s,n,i,p,e,t){h._HB_=h._HB_||{};h._HB_.pid=i;t=b.createElement(s);t.type="text/javascript";t.async=!0;t.src=n;e=b.getElementsByTagName(s)[0];e.parentNode.insertBefore(t,e);})(window,document,"script","https://widget.honeybook.com/assets_users_production/websiteplacements/placement-controller.min.js","${HB_PID}");`}
      </Script>
    </section>
  );
}
