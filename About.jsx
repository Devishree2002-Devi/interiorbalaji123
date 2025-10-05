import React from "react";
import './Home.css';
export default function About() {
  return (
    <div className="page about-page" style={{ background: '#fff', minHeight: '100vh', padding: '0 0 2vw 0', marginTop: '32px' }}>
      <section style={{ padding: '4vw 0 2vw 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5em', fontWeight: 700, color: '#222', marginBottom: '0.5em' }}>About SPACE</h1>
        <div style={{ width: '60px', height: '3px', background: '#646cff', margin: '0.5em auto 2em auto', borderRadius: '2px' }}></div>
        <p style={{ fontSize: '1.2em', color: '#444', maxWidth: '700px', margin: '0 auto 2em auto' }}>
          SPACE is dedicated to transforming interiors with creativity, expertise, and passion. Our mission is to deliver beautiful, functional spaces tailored to each client’s vision.
        </p>
      </section>
      <section className="team-section">
        <div className="team-title">Meet The Team</div>
        <div className="team-divider"></div>
        <div className="team-grid">
          <div className="team-card">
            <img className="team-img" src="https://randomuser.me/api/portraits/men/32.jpg" alt="Team Member" />
            <div className="team-name">Balaji Kumar</div>
            <div className="team-role">Founder & Lead Designer</div>
            <div className="team-socials">
              <span><i className="fab fa-linkedin-in"></i></span>
              <span><i className="fab fa-instagram"></i></span>
            </div>
          </div>
          <div className="team-card">
            <img className="team-img" src="https://randomuser.me/api/portraits/women/44.jpg" alt="Team Member" />
            <div className="team-name">Priya Sharma</div>
            <div className="team-role">Senior Architect</div>
            <div className="team-socials">
              <span><i className="fab fa-linkedin-in"></i></span>
              <span><i className="fab fa-instagram"></i></span>
            </div>
          </div>
          <div className="team-card">
            <img className="team-img" src="https://randomuser.me/api/portraits/men/65.jpg" alt="Team Member" />
            <div className="team-name">Rahul Singh</div>
            <div className="team-role">Project Manager</div>
            <div className="team-socials">
              <span><i className="fab fa-linkedin-in"></i></span>
              <span><i className="fab fa-instagram"></i></span>
            </div>
          </div>
        </div>
      </section>
      <section className="testimonial-section">
        <div className="testimonial-title">Testimonials</div>
        <div className="testimonial-divider"></div>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <img className="testimonial-img" src="https://randomuser.me/api/portraits/women/68.jpg" alt="Client" />
            <div className="testimonial-text">“SPACE exceeded our expectations. The team was professional and creative!”</div>
            <div className="testimonial-name">Aarti Desai</div>
          </div>
          <div className="testimonial-card">
            <img className="testimonial-img" src="https://randomuser.me/api/portraits/men/21.jpg" alt="Client" />
            <div className="testimonial-text">“Highly recommend SPACE for any interior project. Amazing results!”</div>
            <div className="testimonial-name">Vikram Rao</div>
          </div>
          <div className="testimonial-card">
            <img className="testimonial-img" src="https://randomuser.me/api/portraits/women/12.jpg" alt="Client" />
            <div className="testimonial-text">“The attention to detail and service was fantastic.”</div>
            <div className="testimonial-name">Meera Joshi</div>
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-text">
            <h2>Ready to transform your space?</h2>
            <p>Contact us today for a free consultation and quote.</p>
          </div>
          <div className="cta-contact">
            <a href="mailto:info@space.com" className="cta-btn">Email Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
