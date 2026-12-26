

import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Contact form UI is ready. We will connect the API next.");
  };

  return (
    <section className="inner-page contact-page">
      <span className="eyebrow">GET IN TOUCH</span>
      <h1>We're here to help.</h1>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="How can we help?"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit" className="primary-button">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;
