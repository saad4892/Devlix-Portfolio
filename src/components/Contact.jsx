"use client";

import Image from "next/image";
import { useState } from "react";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const INFO = [
  {
    label: "Address",
    value: "Lahore, Pakistan",
    Icon: FiMapPin,
    tone: "bg-[#e8f8fb] text-primary",
  },
  {
    label: "Email",
    value: "hello@devlix.com",
    Icon: FiMail,
    tone: "bg-[#e6f9f3] text-mint",
  },
  {
    label: "Phone",
    value: "+92 300 0000000",
    Icon: FiPhone,
    tone: "bg-[#eef2ff] text-blue",
  },
];

const INITIAL = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function Contact({ content }) {
  const info = [
    {
      label: "Address",
      value: content?.address || INFO[0].value,
      Icon: FiMapPin,
      tone: "bg-[#e8f8fb] text-primary",
    },
    {
      label: "Email",
      value: content?.email || INFO[1].value,
      Icon: FiMail,
      tone: "bg-[#e6f9f3] text-mint",
    },
    {
      label: "Phone",
      value: content?.phone || INFO[2].value,
      Icon: FiPhone,
      tone: "bg-[#eef2ff] text-blue",
    },
  ];
  const [form, setForm] = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    setError("");
    try {
      const res = await fetch("/api/leads/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) {
        throw new Error(json.message || "Failed to send message");
      }
      setStatus(json.message || "Message sent successfully");
      setForm(INITIAL);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section relative overflow-hidden bg-bg-main">
      {/* Corner decorative backgrounds */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Top-left */}
        <div className="absolute -top-6 -left-6 h-48 w-48 opacity-50 sm:-top-8 sm:-left-8 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
          <Image
            src="/images/bg-about.png"
            alt=""
            fill
            className="object-contain object-left-top"
            sizes="288px"
          />
        </div>

        {/* Top-right */}
        <div className="absolute -top-4 -right-4 h-52 w-52 opacity-45 sm:-top-6 sm:-right-6 sm:h-72 sm:w-72 lg:h-80 lg:w-80">
          <Image
            src="/images/services-bg2.webp"
            alt=""
            fill
            className="rotate-180 object-contain object-right-top"
            sizes="320px"
          />
        </div>

        {/* Bottom-left */}
        <div className="absolute -bottom-8 -left-8 h-56 w-56 opacity-40 sm:-bottom-10 sm:-left-10 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
          <Image
            src="/images/background-about.png"
            alt=""
            fill
            className="object-contain object-left-bottom"
            sizes="384px"
          />
        </div>

        {/* Bottom-right accent (reuse brush mark) */}
        <div className="absolute -right-4 -bottom-4 h-44 w-44 rotate-180 opacity-40 sm:-right-6 sm:-bottom-6 sm:h-60 sm:w-60">
          <Image
            src="/images/bg-about.png"
            alt=""
            fill
            className="object-contain object-right-bottom"
            sizes="240px"
          />
        </div>
      </div>

      <div className="section-shell relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center" data-reveal="up">
            <p className="text-sm font-medium text-primary">Contact Me</p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-secondary sm:text-4xl lg:text-[2.6rem]">
              I Want To Hear{" "}
              <span className="relative inline-block">
                From
                <span
                  className="absolute right-0 -bottom-1 left-0 flex h-[3px] overflow-hidden rounded-full"
                  aria-hidden="true"
                >
                  <span className="w-1/2 bg-primary" />
                  <span className="w-1/2 bg-blue" />
                </span>
              </span>{" "}
              You
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-[15px]">
              Please fill out the form on this section to contact with me. Or call
              between 9:00 a.m. and 8:00 p.m. ET, Monday through Friday.
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 xl:gap-20">
            <ul className="space-y-9" data-reveal="left">
              {info.map(({ label, value, Icon, tone }) => (
                <li key={label} className="flex items-center gap-5">
                  <span
                    className={`flex h-[4.25rem] w-[4.25rem] shrink-0 items-center justify-center rounded-full ${tone}`}
                  >
                    <Icon size={28} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-lg font-medium text-secondary">{label}</p>
                    <p className="mt-1 text-[15px] text-text-secondary">{value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <form onSubmit={onSubmit} className="w-full" data-reveal="right">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-4">
                <Field
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={onChange}
                />
                <Field
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={onChange}
                />
                <Field
                  name="phone"
                  type="tel"
                  placeholder="Your Phone"
                  value={form.phone}
                  onChange={onChange}
                />
                <Field
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={onChange}
                />
              </div>

              <textarea
                name="message"
                rows={6}
                placeholder="Write your message here"
                value={form.message}
                onChange={onChange}
                className="contact-input mt-4 w-full resize-y rounded-lg border border-border bg-bg-main/90 px-4 py-3.5 text-[15px] text-secondary outline-none placeholder:text-text-secondary/65 focus:border-primary sm:mt-4"
              />

              <button
                type="submit"
                disabled={loading}
                className="btn-scale-fill btn-scale-fill--primary mt-5 inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-medium disabled:opacity-70"
              >
                <span className="relative z-10">
                  {loading ? "Sending..." : "Submit Now"}
                </span>
              </button>
              {status ? (
                <p className="mt-3 text-sm font-medium text-mint">{status}</p>
              ) : null}
              {error ? (
                <p className="mt-3 text-sm font-medium text-red-500">{error}</p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ name, type = "text", placeholder, value, onChange }) {
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="contact-input w-full rounded-lg border border-border bg-bg-main/90 px-4 py-3.5 text-[15px] text-secondary outline-none placeholder:text-text-secondary/65 focus:border-primary"
    />
  );
}
