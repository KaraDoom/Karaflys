"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { getAttribution } from "@/lib/attribution";
import { trackLead } from "@/lib/analytics";
import type { FieldErrors } from "@/lib/enquiry";
import { services, site, type ServiceValue } from "@/lib/site";
import { CallLink } from "./CallLink";

type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  defaultService?: ServiceValue;
  heading?: string;
  intro?: string;
  /** Identifies the form for analytics, e.g. "home", "cruises". */
  formId: string;
};

const initial = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  destination: "",
  travelDates: "",
  travelers: "",
  notes: "",
};

type Values = typeof initial;

export function EnquiryForm({ defaultService, heading = "Start your enquiry", intro, formId }: Props) {
  const uid = useId();
  const [values, setValues] = useState<Values>({ ...initial, service: defaultService ?? "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success" || status === "error") statusRef.current?.focus();
  }, [status]);

  const id = (name: string) => `${uid}-${name}`;
  const set = (name: keyof Values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));

  function clientValidate(v: Values): FieldErrors {
    const out: FieldErrors = {};
    if (v.fullName.trim().length < 2) out.fullName = "Please enter your full name.";
    if (v.phone.replace(/\D/g, "").length < 10) out.phone = "Please enter a valid phone number, including area code.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) out.email = "Please enter a valid email address.";
    if (!v.service) out.service = "Please choose the service you need.";
    if (v.destination.trim().length < 2) out.destination = "Please tell us where you'd like to go.";
    if (v.travelDates.trim().length < 2) out.travelDates = "Please give approximate travel dates.";
    return out;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const local = clientValidate(values);
    setErrors(local);
    if (Object.keys(local).length) {
      const first = Object.keys(local)[0];
      document.getElementById(id(first))?.focus();
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: honeypot.current?.value ?? "",
          startedAt: startedAt.current,
          pagePath: window.location.pathname,
          attribution: getAttribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (res.ok && data.ok) {
        setStatus("success");
        trackLead(values.service);
        setValues({ ...initial, service: defaultService ?? "" });
        return;
      }
      if (data.errors) setErrors(data.errors);
      setStatus("error");
      setMessage(
        data.message ||
          `Sorry, something went wrong and your enquiry was not sent. Please call us at ${site.phoneDisplay}.`,
      );
    } catch {
      setStatus("error");
      setMessage(
        `We couldn't reach our server, so your enquiry was not sent. Please check your connection or call us at ${site.phoneDisplay}.`,
      );
    }
  }

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-teal-700/20 bg-teal-100/60 p-8 outline-none"
      >
        <p className="eyebrow">Enquiry received</p>
        <h3 className="mt-3 text-3xl">Thank you — your enquiry is with our team.</h3>
        <p className="mt-4 leading-relaxed text-muted">
          A Karaflys travel advisor will contact you using the details you provided. If your trip is soon or you&apos;d
          rather talk it through now, call us.
        </p>
        <CallLink location={`form_success_${formId}`} className="btn-primary mt-6" />
      </div>
    );
  }

  const field = (name: keyof Values) => ({
    id: id(name),
    name,
    value: values[name],
    onChange: set(name),
    "aria-invalid": errors[name as keyof FieldErrors] ? true : undefined,
    "aria-describedby": errors[name as keyof FieldErrors] ? id(`${name}-error`) : undefined,
    className: "field-input",
  });

  const err = (name: keyof FieldErrors) =>
    errors[name] ? (
      <p id={id(`${name}-error`)} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  return (
    <div>
      <h3 className="text-3xl sm:text-4xl">{heading}</h3>
      {intro && <p className="mt-3 leading-relaxed text-muted">{intro}</p>}

      <form noValidate onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2" aria-describedby={id("privacy")}>
        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor={id("website")}>Leave this field empty</label>
          <input ref={honeypot} id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <label htmlFor={id("fullName")} className="field-label">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input {...field("fullName")} type="text" autoComplete="name" required />
          {err("fullName")}
        </div>

        <div>
          <label htmlFor={id("phone")} className="field-label">
            Phone <span aria-hidden="true">*</span>
          </label>
          <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" required />
          {err("phone")}
        </div>

        <div>
          <label htmlFor={id("email")} className="field-label">
            Email <span aria-hidden="true">*</span>
          </label>
          <input {...field("email")} type="email" autoComplete="email" required />
          {err("email")}
        </div>

        <div>
          <label htmlFor={id("service")} className="field-label">
            Service <span aria-hidden="true">*</span>
          </label>
          <select {...field("service")} required>
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          {err("service")}
        </div>

        <div>
          <label htmlFor={id("destination")} className="field-label">
            Destination <span aria-hidden="true">*</span>
          </label>
          <input {...field("destination")} type="text" placeholder="e.g. Mediterranean, Tokyo, Bali" required />
          {err("destination")}
        </div>

        <div>
          <label htmlFor={id("travelDates")} className="field-label">
            Travel dates <span aria-hidden="true">*</span>
          </label>
          <input {...field("travelDates")} type="text" placeholder="e.g. Early June, flexible" required />
          {err("travelDates")}
        </div>

        <div>
          <label htmlFor={id("travelers")} className="field-label">
            Number of travelers
          </label>
          <input {...field("travelers")} type="number" min={1} max={99} inputMode="numeric" />
          {err("travelers")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={id("notes")} className="field-label">
            Anything else we should know?
          </label>
          <textarea
            {...field("notes")}
            rows={4}
            placeholder="Departure city, budget range, cabin preference, special occasions…"
          />
          {err("notes")}
        </div>

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p id={id("privacy")} className="max-w-md text-xs leading-relaxed text-muted">
            * Required. Please don&apos;t include payment card or passport details — we never ask for them in this
            form.
          </p>
          <button type="submit" className="btn-primary min-w-48 py-3.5" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Send enquiry"}
          </button>
        </div>

        {status === "error" && (
          <div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            className="rounded-lg border border-red-800/25 bg-red-50 p-4 text-sm text-red-900 outline-none sm:col-span-2"
          >
            {message}
          </div>
        )}
      </form>
    </div>
  );
}
