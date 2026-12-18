"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Message was not accepted");
      setStatus("success");
      form.reset();
    } catch { setStatus("error"); }
  }

  return (
    <form className="contact-form" action="https://getform.io/f/ayvvzdpb" method="POST" onSubmit={submit} aria-label="Contact Khac Cuong" aria-busy={status === "sending"}>
      <div className="form-name-grid">
        <div><label htmlFor="firstName">First name <span aria-hidden="true">*</span></label><Input id="firstName" name="firstName" type="text" autoComplete="given-name" placeholder="Your first name" required maxLength={100} /></div>
        <div><label htmlFor="lastName">Last name</label><Input id="lastName" name="lastName" type="text" autoComplete="family-name" placeholder="Your last name" maxLength={100} /></div>
      </div>
      <div><label htmlFor="email">Email <span aria-hidden="true">*</span></label><Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></div>
      <div><label htmlFor="message">What do you have in mind? <span aria-hidden="true">*</span></label><Textarea id="message" name="message" placeholder="Tell me a little about your idea…" required rows={4} maxLength={5000} /></div>
      <div className="form-bottom"><p>Fields marked * are required.</p><Button className="primary-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</Button></div>
      <div role="status" aria-live="polite" aria-atomic="true" className="form-status">
        {status === "success" && <p className="text-accent">Thanks for reaching out. Your message has been sent!</p>}
        {status === "error" && <p>Something went wrong. Please try again, or <a className="text-link" href="mailto:cuong19012002@gmail.com">email me directly</a>.</p>}
      </div>
    </form>
  );
}
