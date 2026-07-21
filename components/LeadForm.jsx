"use client";

import { useState } from "react";

const INITIAL_FORM = {
  name: "",
  email: "",
  company: "",
  teamSize: "",
  message: "",
};

export default function LeadForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); 
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
        <div className="text-4xl">🎉</div>
        <h3 className="mt-4 text-xl font-semibold">Thanks for reaching out!</h3>
        <p className="mt-2 text-sm text-muted">
          Our team will get back to you within 1 business day.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-brand hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-8 shadow-sm space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Full Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <Field
          label="Work Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Company"
          name="company"
          value={form.company}
          onChange={handleChange}
          required
        />
        <Field
          label="Team Size"
          name="teamSize"
          value={form.teamSize}
          onChange={handleChange}
          placeholder="e.g. 25"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground/80">
          What are you looking to solve?
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          className="mt-1.5 w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm outline-none focus:border-brand"
          placeholder="Tell us a bit about your team's upskilling goals"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : "Request a Demo"}
      </button>
    </form>
  );
}

function Field({ label, name, value, onChange, type = "text", required, placeholder }) {
  return (
    <div>
      <label className="text-sm font-medium text-foreground/80" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm outline-none focus:border-brand"
      />
    </div>
  );
}
