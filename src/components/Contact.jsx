import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const loading = status.state === "sending";
  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ state: "error", message: "Please fill in your name, email and message." });
      return;
    }
    setStatus({ state: "sending", message: "Sending your message…" });
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Hwan Chin Yang",
          from_email: form.email,
          to_email: "hwanchinyang@gmail.com",
          message: `from ${form.email}: ${form.message}`,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      setStatus({ state: "success", message: "Thanks for reaching out. I’ll get back to you as soon as possible." });
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus({ state: "error", message: "Your message couldn’t be sent. Please try again or email me directly. Your draft is still here." });
    }
  };

  return (
    <section id="contact" className="page-section contact-section" aria-labelledby="contact-title">
      <h2 id="contact-title">Get in touch</h2>
      <p>For roles, projects, or a conversation about software, email me at <a href="mailto:hwanchinyang@gmail.com">hwanchinyang@gmail.com</a>.</p>
      <details className="contact-disclosure">
        <summary>Use the contact form</summary>
        <form onSubmit={handleSubmit} className="contact-form" aria-busy={loading}>
          <label>Name<input required autoComplete="name" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" disabled={loading} /></label>
          <label>Email<input required autoComplete="email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" disabled={loading} /></label>
          <label>Message<textarea required rows={4} name="message" value={form.message} onChange={handleChange} placeholder="What are you working on?" disabled={loading} /></label>
          <button type="submit" disabled={loading} className="button-primary">{loading ? "Sending…" : "Send message"}<span aria-hidden="true">↗</span></button>
          <p role="status" aria-live="polite" className={`form-status ${status.state}`}>{status.message}</p>
        </form>
      </details>
    </section>
  );
};

export default Contact;
