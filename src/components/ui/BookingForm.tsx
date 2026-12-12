"use client";

import { ArrowLeft, Check, Copy, MessageSquareText, Phone, Send } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import { FacebookIcon } from "@/components/ui/Icons";
import { business, smsHref, telHref } from "@/content/business";
import { serviceOptions, vehicleOptions } from "@/content/services";

type Values = {
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  vehicleType: string;
  service: string;
  date: string;
  location: string;
  details: string;
};

const empty: Values = { name: "", phone: "", email: "", vehicle: "", vehicleType: "", service: "", date: "", location: "", details: "" };

type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (!digits) e.phone = "Please enter a phone number so we can reach you.";
  else if (digits.length < 10 || digits.length > 11) e.phone = "Please enter a 10-digit phone number.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "That email address doesn't look right.";
  if (!v.vehicle.trim()) e.vehicle = "Please tell us the make and model.";
  if (!v.vehicleType) e.vehicleType = "Please choose a vehicle type.";
  if (!v.service) e.service = "Please choose a service.";
  if (!v.location.trim()) e.location = "Please tell us where the vehicle will be.";
  return e;
}

function formatDate(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

/** Callback ref: earliest selectable date is today in the visitor's timezone. */
function setMinToToday(el: HTMLInputElement | null) {
  if (!el) return;
  const t = new Date();
  t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
  el.min = t.toISOString().slice(0, 10);
}

function buildMessage(v: Values) {
  const rows: [string, string][] = [
    ["Name", v.name.trim()],
    ["Phone", v.phone.trim()],
    ["Email", v.email.trim()],
    ["Vehicle", `${v.vehicle.trim()} (${v.vehicleType})`],
    ["Service", v.service],
    ["Preferred date", formatDate(v.date)],
    ["Location", v.location.trim()],
    ["Details", v.details.trim()],
  ];
  const body = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
  return `Hi TNT Mobile Detailing, I'd like to request an appointment.\n\n${body}`;
}

export function BookingForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const formId = useId();
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // "Request a Quote" links elsewhere on the page carry data-service to preselect it.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[data-service]");
      const service = link?.dataset.service;
      if (service && serviceOptions.includes(service)) {
        setMessage(null);
        setValues((v) => ({ ...v, service }));
        setErrors((er) => ({ ...er, service: undefined }));
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (message) resultRef.current?.focus();
  }, [message]);

  const set = (key: keyof Values) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setCopied(false);
    setMessage(buildMessage(values));
  };

  const copy = async () => {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const openMessenger = async () => {
    await copy();
    window.open(business.links.messenger, "_blank", "noopener,noreferrer");
  };

  const fieldProps = (key: keyof Values) => ({
    id: `${formId}-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${formId}-${key}-error` : undefined,
  });

  const errorText = (key: keyof Values) =>
    errors[key] ? (
      <p id={`${formId}-${key}-error`} className="mt-2 text-sm text-brand-400">
        {errors[key]}
      </p>
    ) : null;

  if (message) {
    return (
      <div ref={resultRef} tabIndex={-1} className="bg-ink-900 p-6 ring-1 ring-white/10 outline-none sm:p-10" aria-live="polite">
        <span className="flex size-12 -skew-x-[10deg] items-center justify-center bg-brand text-white">
          <Check className="size-6 skew-x-[10deg]" aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-3xl font-extrabold tracking-wide text-chalk uppercase">Your request is ready to send</h3>
        <p className="mt-3 leading-relaxed text-steel-300">
          Send it to TNT Mobile Detailing using one of the options below. We&apos;ll get back to you to confirm the details
          and set your appointment.
        </p>

        <pre className="mt-6 max-h-64 overflow-auto bg-ink-950 p-5 font-sans text-sm leading-relaxed whitespace-pre-wrap text-steel-300 ring-1 ring-white/[0.06]">
          {message}
        </pre>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a href={smsHref(message)} className="btn btn-primary w-full">
            <MessageSquareText className="size-5" aria-hidden="true" /> Send as Text
          </a>
          <button type="button" onClick={openMessenger} className="btn btn-ghost w-full">
            <FacebookIcon className="size-4" /> Send on Messenger
          </button>
          <button type="button" onClick={copy} className="btn btn-ghost w-full">
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {copied ? "Copied" : "Copy Request"}
          </button>
          <a href={telHref} className="btn btn-ghost w-full">
            <Phone className="size-4" aria-hidden="true" /> Call Instead
          </a>
        </div>
        <p className="mt-5 text-sm text-steel-500" role="status">
          {copied
            ? "Request copied. If Messenger opened, paste it into the chat."
            : "“Send as Text” opens your phone's messaging app with everything filled in. On a computer, use Messenger or copy the request."}
        </p>

        <button
          type="button"
          onClick={() => setMessage(null)}
          className="mt-8 inline-flex items-center gap-2 font-display text-sm font-bold tracking-[0.14em] text-steel-300 uppercase hover:text-chalk"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Edit my request
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="bg-ink-900 p-6 ring-1 ring-white/10 sm:p-10" aria-label="Appointment request">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`${formId}-name`}>Full Name *</label>
          <input {...fieldProps("name")} type="text" autoComplete="name" className="field" placeholder="Jane Smith" />
          {errorText("name")}
        </div>
        <div>
          <label className="label" htmlFor={`${formId}-phone`}>Phone Number *</label>
          <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" className="field" placeholder="(903) 555-0123" />
          {errorText("phone")}
        </div>
        <div>
          <label className="label" htmlFor={`${formId}-email`}>Email Address</label>
          <input {...fieldProps("email")} type="email" autoComplete="email" className="field" placeholder="you@example.com" />
          {errorText("email")}
        </div>
        <div>
          <label className="label" htmlFor={`${formId}-vehicle`}>Vehicle Make &amp; Model *</label>
          <input {...fieldProps("vehicle")} type="text" className="field" placeholder="e.g. 2020 Ford F-150" />
          {errorText("vehicle")}
        </div>
        <div>
          <label className="label" htmlFor={`${formId}-vehicleType`}>Vehicle Type *</label>
          <select {...fieldProps("vehicleType")} className="field">
            <option value="" disabled>Select vehicle type</option>
            {vehicleOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          {errorText("vehicleType")}
        </div>
        <div>
          <label className="label" htmlFor={`${formId}-service`}>Service Interested In *</label>
          <select {...fieldProps("service")} className="field">
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          {errorText("service")}
        </div>
        <div>
          <label className="label" htmlFor={`${formId}-date`}>Preferred Date</label>
          <input {...fieldProps("date")} type="date" ref={setMinToToday} className="field [color-scheme:dark]" />
        </div>
        <div>
          <label className="label" htmlFor={`${formId}-location`}>Service Location *</label>
          <input {...fieldProps("location")} type="text" autoComplete="street-address" className="field" placeholder="Address or area in Texarkana" />
          {errorText("location")}
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor={`${formId}-details`}>Additional Details</label>
          <textarea
            {...fieldProps("details")}
            rows={4}
            className="field resize-y"
            placeholder="Pet hair, stains, sap, a big trip coming up... anything we should know."
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary">
          Request an Appointment <Send className="size-4" aria-hidden="true" />
        </button>
        <p className="max-w-xs text-sm text-steel-500">
          Your request goes straight to TNT by text or Messenger. Nothing is stored on this website.
        </p>
      </div>
    </form>
  );
}
