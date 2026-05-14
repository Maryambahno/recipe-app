import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  }

  return (
    <section>
      <h2>Kontakt</h2>
      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="contact-name">Namn</label>
        <input
          id="contact-name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="contact-message">Meddelande</label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button>Skicka</button>
      </form>
      {submitted && <p className="message">Tack! Formuläret är skickat.</p>}
    </section>
  );
}
