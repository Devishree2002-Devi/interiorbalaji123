import React, { useState, useEffect } from "react";
import './Home.css';
export default function Contact() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => { e.preventDefault(); setSubmitted(true); };
  return (
    <div className="page contact-page" style={{ background: '#fff', minHeight: '100vh', padding: '0 0 2vw 0', marginTop: '32px' }}>
      <section style={{ padding: '4vw 0 2vw 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5em', fontWeight: 700, color: '#222', marginBottom: '0.5em' }}>Contact Us</h1>
        <div style={{ width: '60px', height: '3px', background: '#646cff', margin: '0.5em auto 2em auto', borderRadius: '2px' }}></div>
        <p style={{ fontSize: '1.2em', color: '#444', maxWidth: '700px', margin: '0 auto 2em auto' }}>
          Get in touch with SPACE for your interior needs. We’re here to help you create your dream space.
        </p>
      </section>
      <section style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '3vw', padding: '2vw 0' }}>
        <div style={{ minWidth: '320px', maxWidth: '400px', background: '#f8f9fa', borderRadius: '12px', boxShadow: '0 2px 8px rgba(100,108,255,0.08)', padding: '2em 1.5em', marginBottom: '2vw' }}>
          <h3 style={{ color: '#222', marginBottom: '1em' }}>Contact Information</h3>
          <ul style={{ listStyle: 'none', padding: 0, color: '#444', fontSize: '1.05em' }}>
            <li style={{ marginBottom: '0.7em' }}><i className="fas fa-map-marker-alt" style={{ marginRight: '0.7em', color: '#646cff' }}></i>4578 Marmora Road, Glasgow 89GR</li>
            <li style={{ marginBottom: '0.7em' }}><i className="fas fa-envelope" style={{ marginRight: '0.7em', color: '#646cff' }}></i>info@demolink.org</li>
            <li style={{ marginBottom: '0.7em' }}><i className="fas fa-phone" style={{ marginRight: '0.7em', color: '#646cff' }}></i>1-800-1234-567</li>
            <li style={{ marginBottom: '0.7em' }}><i className="fas fa-mobile-alt" style={{ marginRight: '0.7em', color: '#646cff' }}></i>+44 987-654-3210</li>
          </ul>
        </div>
  <form onSubmit={handleSubmit} style={{ minWidth: '800px', maxWidth: '1000px', background: '#fff', borderRadius: '16px', boxShadow: '0 2px 12px rgba(100,108,255,0.10)', padding: '2.5em 2em', marginBottom: '2vw', display: 'flex', flexDirection: 'column', gap: '1.2em' }}>
          <h3 style={{ color: '#222', marginBottom: '1em' }}>Send Us a Message</h3>
          <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222' }} />
          <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222' }} />
          <input type="text" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222' }} />
          <input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222' }} />
          <textarea name="message" placeholder="Your Message" value={form.message} onChange={handleChange} required rows={5} style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222', resize: 'vertical' }} />
          <button type="submit" style={{ background: '#646cff', color: '#fff', border: 'none', borderRadius: '2em', padding: '1em 2.5em', fontSize: '1.15em', fontWeight: 600, cursor: 'pointer', marginTop: '0.5em' }}>Send Message</button>
          {submitted && <div style={{ color: '#3867d6', marginTop: '1em' }}>Thank you! We will get back to you soon.</div>}
        </form>
      </section>
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-text">
            <h2>Let’s create something amazing together!</h2>
            <p>Contact us today for a free consultation and quote.</p>
          </div>
          <div className="cta-contact">
            <a href="mailto:info@space.com" className="cta-btn">Email Us</a>
          </div>
        </div>
      </section>
      <style>{`
        ::placeholder {
          color: #222 !important;
          opacity: 1;
        }
        @media (max-width: 1200px) {
          form {
            max-width: 98vw !important;
            min-width: 0 !important;
            padding: 1.2em 0.5em !important;
          }
        }
      `}</style>
    </div>
  );
}
