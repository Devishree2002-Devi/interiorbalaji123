import React, { useState } from "react";
import './Home.css';
export default function RequestQuote() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', project: '', budget: '', details: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => { e.preventDefault(); setSubmitted(true); };
  return (
    <div className="page request-quote-page" style={{ background: '#fff', minHeight: '100vh', padding: '0 0 2vw 0' }}>
      <section style={{ padding: '4vw 0 2vw 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5em', fontWeight: 700, color: '#222', marginBottom: '0.5em' }}>Request a Quote</h1>
        <div style={{ width: '60px', height: '3px', background: '#646cff', margin: '0.5em auto 2em auto', borderRadius: '2px' }}></div>
        <p style={{ fontSize: '1.2em', color: '#444', maxWidth: '700px', margin: '0 auto 2em auto' }}>
          Fill out the form below to request a quote for your project. We’ll get back to you with a detailed proposal.
        </p>
      </section>
      <section style={{ display: 'flex', justifyContent: 'center', padding: '2vw 0' }}>
  <form onSubmit={handleSubmit} style={{ minWidth: '800px', maxWidth: '1000px', background: '#fff', borderRadius: '16px', boxShadow: '0 2px 12px rgba(100,108,255,0.10)', padding: '2.5em 2em', marginBottom: '2vw', display: 'flex', flexDirection: 'column', gap: '1.2em' }}>
          <h3 style={{ color: '#222', marginBottom: '1em' }}>Project Details</h3>
          <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222' }} />
          <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222' }} />
          <input type="text" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222' }} />
          <input type="text" name="project" placeholder="Project Type (e.g. Home, Office)" value={form.project} onChange={handleChange} required style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222' }} />
          <input type="text" name="budget" placeholder="Estimated Budget" value={form.budget} onChange={handleChange} required style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222' }} />
          <textarea name="details" placeholder="Project Details" value={form.details} onChange={handleChange} required rows={5} style={{ padding: '1em', borderRadius: '10px', border: '1px solid #ccc', fontSize: '1.08em', background: '#fff', color: '#222', resize: 'vertical' }} />
          <button type="submit" style={{ background: '#646cff', color: '#fff', border: 'none', borderRadius: '2em', padding: '1em 2.5em', fontSize: '1.15em', fontWeight: 600, cursor: 'pointer', marginTop: '0.5em' }}>Request Quote</button>
          {submitted && <div style={{ color: '#3867d6', marginTop: '1em' }}>Thank you! We will contact you soon with your quote.</div>}
        </form>
      </section>
      <section style={{ background: '#f8f9fa', padding: '3vw 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2em', fontWeight: 600, color: '#222', marginBottom: '1em' }}>How It Works</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2em', flexWrap: 'wrap', maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(100,108,255,0.08)', padding: '2em 1.5em', minWidth: '220px', margin: '1em 0' }}>
            <div style={{ fontSize: '2em', color: '#646cff', marginBottom: '0.5em' }}><i className="fas fa-search"></i></div>
            <div style={{ fontWeight: 600, fontSize: '1.1em', marginBottom: '0.3em' }}>Consultation</div>
            <div style={{ color: '#555' }}>We discuss your needs and vision for the project.</div>
          </div>
          <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(100,108,255,0.08)', padding: '2em 1.5em', minWidth: '220px', margin: '1em 0' }}>
            <div style={{ fontSize: '2em', color: '#646cff', marginBottom: '0.5em' }}><i className="fas fa-pencil-ruler"></i></div>
            <div style={{ fontWeight: 600, fontSize: '1.1em', marginBottom: '0.3em' }}>Quote & Planning</div>
            <div style={{ color: '#555' }}>We provide a detailed quote and project plan.</div>
          </div>
          <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(100,108,255,0.08)', padding: '2em 1.5em', minWidth: '220px', margin: '1em 0' }}>
            <div style={{ fontSize: '2em', color: '#646cff', marginBottom: '0.5em' }}><i className="fas fa-tools"></i></div>
            <div style={{ fontWeight: 600, fontSize: '1.1em', marginBottom: '0.3em' }}>Execution</div>
            <div style={{ color: '#555' }}>We bring your vision to life with expert execution.</div>
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-text">
            <h2>Ready to get started?</h2>
            <p>Submit your project details and we’ll send you a quote soon.</p>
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
