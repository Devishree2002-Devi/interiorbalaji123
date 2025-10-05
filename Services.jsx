import React from "react";
import './Home.css';
export default function Services() {
  return (
    <div className="page services-page" style={{ background: '#fff', minHeight: '100vh', padding: '0 0 2vw 0', marginTop: '32px' }}>
      <section style={{ padding: '4vw 0 2vw 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5em', fontWeight: 700, color: '#222', marginBottom: '0.5em' }}>Our Services</h1>
        <div style={{ width: '60px', height: '3px', background: '#646cff', margin: '0.5em auto 2em auto', borderRadius: '2px' }}></div>
        <p style={{ fontSize: '1.2em', color: '#444', maxWidth: '700px', margin: '0 auto 2em auto' }}>
          We offer a comprehensive range of interior design services to suit every need and budget. Explore our offerings below.
        </p>
      </section>
      <section className="help-section">
        <div className="help-title">What We Offer</div>
        <div className="help-divider"></div>
        <div className="help-grid">
          <div className="help-card">
            <div className="help-icon"><i className="fas fa-couch"></i></div>
            <h3>Residential Design</h3>
            <p>Transform your home with personalized, functional, and beautiful interiors.</p>
          </div>
          <div className="help-card">
            <div className="help-icon"><i className="fas fa-building"></i></div>
            <h3>Commercial Spaces</h3>
            <p>Modern, efficient designs for offices, retail, and hospitality environments.</p>
          </div>
          <div className="help-card">
            <div className="help-icon"><i className="fas fa-paint-roller"></i></div>
            <h3>Renovation & Remodeling</h3>
            <p>Upgrade and refresh your existing spaces with expert renovation services.</p>
          </div>
        </div>
      </section>
      <section style={{ background: '#f8f9fa', padding: '3vw 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2em', fontWeight: 600, color: '#222', marginBottom: '1em' }}>Our Process</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2em', flexWrap: 'wrap', maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(100,108,255,0.08)', padding: '2em 1.5em', minWidth: '220px', margin: '1em 0' }}>
            <div style={{ fontSize: '2em', color: '#646cff', marginBottom: '0.5em' }}><i className="fas fa-search"></i></div>
            <div style={{ fontWeight: 600, fontSize: '1.1em', marginBottom: '0.3em' }}>Consultation</div>
            <div style={{ color: '#555' }}>We start with understanding your needs and vision.</div>
          </div>
          <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(100,108,255,0.08)', padding: '2em 1.5em', minWidth: '220px', margin: '1em 0' }}>
            <div style={{ fontSize: '2em', color: '#646cff', marginBottom: '0.5em' }}><i className="fas fa-pencil-ruler"></i></div>
            <div style={{ fontWeight: 600, fontSize: '1.1em', marginBottom: '0.3em' }}>Design & Planning</div>
            <div style={{ color: '#555' }}>Our experts craft a tailored design plan for your space.</div>
          </div>
          <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(100,108,255,0.08)', padding: '2em 1.5em', minWidth: '220px', margin: '1em 0' }}>
            <div style={{ fontSize: '2em', color: '#646cff', marginBottom: '0.5em' }}><i className="fas fa-tools"></i></div>
            <div style={{ fontWeight: 600, fontSize: '1.1em', marginBottom: '0.3em' }}>Execution</div>
            <div style={{ color: '#555' }}>We bring the design to life with quality materials and skilled workmanship.</div>
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-text">
            <h2>Ready to start your project?</h2>
            <p>Contact us today for a free consultation and quote.</p>
          </div>
          <div className="cta-contact">
            <a href="/request-quote" className="cta-btn">Request Quote</a>
          </div>
        </div>
      </section>
    </div>
  );
}
