import React, { useState } from "react";
import { Section, SectionHead, Reveal } from "./Signal";
import { ArrowUpRight } from "./Icons";

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;
const EMAIL = "agogte.career@gmail.com";

const channels = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    label: "LinkedIn",
    value: "in/advait-gogte",
    href: "https://www.linkedin.com/in/advait-gogte/",
  },
  {
    label: "GitHub",
    value: "github.com/agogte",
    href: "https://github.com/agogte",
  },
];

const sendMessage = (fields) => {
  if (!ENDPOINT) return Promise.reject(new Error("Contact endpoint is not configured."));

  return fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  }).then((response) =>
    response
      .json()
      .catch(() => ({}))
      .then((body) => {
        if (!response.ok) throw new Error(body.error || "Could not send right now.");
      })
  );
};

const ContactForm = () => {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    setStatus("sending");
    setError("");
    sendMessage(fields)
      .then(() => {
        form.reset();
        setStatus("sent");
      })
      .catch((err) => {
        setError(err.message);
        setStatus("error");
      });
  };

  if (status === "sent") {
    return (
      <div role="status" className="fade-in">
        <p className="tagline">Message sent</p>
        <p className="mt-2 text-ink-2">
          Thanks for reaching out. I'll reply to the email you gave me.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-secondary mt-6"
        >
          Send another
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="caption mb-1.5 block font-semibold">
          Name
        </label>
        <input id="name" type="text" name="name" required className="field" />
      </div>

      <div>
        <label htmlFor="email" className="caption mb-1.5 block font-semibold">
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          className="field"
        />
      </div>

      <div>
        <label htmlFor="message" className="caption mb-1.5 block font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows="4"
          required
          className="field resize-y"
        />
      </div>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-6 pt-2">
        <button type="submit" disabled={sending} className="btn-primary">
          {sending ? "Sending..." : "Send message"}
        </button>

        <p role="alert" className="caption text-ink-2">
          {status === "error" && (
            <>
              {error}{" "}
              <a href={`mailto:${EMAIL}`} className="text-accent underline underline-offset-4">
                Email me instead
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
};

const Contact = () => (
  <Section name="Contact" tone="alt">
    <SectionHead
      eyebrow="Contact"
      title="Let's talk."
      note="Send a note and I'll get back to you."
    />

    <div className="grid gap-12 md:grid-cols-[1.1fr_.9fr] md:gap-[72px]">
      <Reveal>
        <ContactForm />
      </Reveal>

      <Reveal delay={80}>
        <h3 className="headline mb-4">Or reach me directly</h3>
        <ul>
          {channels.map(({ label, value, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 border-t border-line py-4"
              >
                <span className="text-ink-2">{label}</span>
                <span className="flex items-center gap-1.5 break-all text-right text-accent">
                  {value}
                  <ArrowUpRight size={12} className="nudge shrink-0" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </Section>
);

export default Contact;
