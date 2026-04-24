"use client";

import { useState } from "react";

const today = new Date().toISOString().slice(0, 10);

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: today,
    checkOut: today,
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Submission failed");

      setStatus("success");
      setFeedback("Your request has been received. We will contact you shortly.");
      setFormData((current) => ({ ...current, message: "" }));
    } catch (error) {
      setStatus("error");
      setFeedback("Something went wrong. Please try again or contact us directly.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/20">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm text-slate-300">
          <span className="mb-2 block text-sm font-medium text-slate-200">Full name</span>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Jane Doe"
            className="w-full rounded-3xl border border-slate-800 bg-slate-900/95 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-400/30"
          />
        </label>
        <label className="block text-sm text-slate-300">
          <span className="mb-2 block text-sm font-medium text-slate-200">Email address</span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="hello@example.com"
            className="w-full rounded-3xl border border-slate-800 bg-slate-900/95 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-400/30"
          />
        </label>
        <label className="block text-sm text-slate-300">
          <span className="mb-2 block text-sm font-medium text-slate-200">Phone</span>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="(555) 123-4567"
            className="w-full rounded-3xl border border-slate-800 bg-slate-900/95 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-400/30"
          />
        </label>
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block text-sm text-slate-300">
            <span className="mb-2 block text-sm font-medium text-slate-200">Check-in</span>
            <input
              type="date"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleChange}
              className="w-full rounded-3xl border border-slate-800 bg-slate-900/95 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-400/30"
            />
          </label>
          <label className="block text-sm text-slate-300">
            <span className="mb-2 block text-sm font-medium text-slate-200">Check-out</span>
            <input
              type="date"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleChange}
              className="w-full rounded-3xl border border-slate-800 bg-slate-900/95 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-400/30"
            />
          </label>
        </div>
      </div>
      <label className="block text-sm text-slate-300">
        <span className="mb-2 block text-sm font-medium text-slate-200">Message</span>
        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your plans or special requests."
          className="w-full rounded-[1.5rem] border border-slate-800 bg-slate-900/95 px-4 py-4 text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-400/30"
        />
      </label>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-400">We will confirm availability and reach out within one business day.</p>
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Sending..." : "Submit Request"}
        </button>
      </div>
      {feedback ? (
        <p className={`text-sm ${status === "success" ? "text-emerald-300" : "text-rose-300"}`}>{feedback}</p>
      ) : null}
    </form>
  );
}
