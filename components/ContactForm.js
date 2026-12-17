"use client";

import { useCallback, useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  // One handler for all inputs: the input's "name" is the key in state
  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Enter your name.";
    if (!form.email.trim()) newErrors.email = "Enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email, like name@example.com.";
    if (!form.message.trim()) newErrors.message = "Enter a message.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setStatus("error");
      return;
    }
    // No backend yet: this only simulates a successful send
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#dfcbd3] bg-white/80 px-4 py-3 outline-none transition focus:border-[#dc6c91] focus:ring-2 focus:ring-[#f7cada] dark:border-[#59434d] dark:bg-[#2c2327]";

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-lg space-y-4">
      <div>
        <label htmlFor="name" className="font-medium">Name</label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          className={inputClass}
        />
        {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="font-medium">Email</label>
        <input
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className={inputClass}
        />
        {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className="font-medium">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          className={inputClass}
        />
        {errors.message && (
          <p className="text-sm text-red-600">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="rounded-full bg-[#dc6c91] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(220,108,145,0.16)]"
      >
        Send message
      </button>

      {status === "success" && (
        <p className="text-green-700 dark:text-green-400">
          Message sent. Thank you for reaching out.
        </p>
      )}
      {status === "error" && (
        <p className="text-red-600">Fix the errors above, then send again.</p>
      )}
    </form>
  );
}
