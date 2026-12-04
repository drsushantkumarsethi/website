'use client';

import React from 'react';
import Link from 'next/link';
import { doctorData } from '../data/doctorData';
import { useAppointment } from './AppointmentContext';

export default function SiteFooter() {
  const { openBooking } = useAppointment();

  return (
    <footer className="site-footer">
      <div className="container">
        {/* Main 4-Column Grid */}
        <div className="footer-main-grid">
          {/* Column 1: Brand & Philosophy */}
          <div className="footer-brand-col">
            <Link href="/" className="brand-logo footer-logo" aria-label="Home">
              <div className="logo-circle" aria-hidden="true">
                <span>S</span>
                <span className="logo-plus">+</span>
              </div>
              <div className="brand-text-col">
                <span className="brand-name">{doctorData.doctor.fullName}</span>
                <span className="brand-sub">
                  <span className="brand-sub-part">GASTROENTEROLOGY, HEPATOLOGY, </span>
                  <span className="brand-sub-part">ENDOSCOPY &amp; LIVER TRANSPLANT</span>
                </span>
              </div>
            </Link>

            <div className="footer-brand-quote">
              <div className="quote-main">Thoughtful care.</div>
              <div className="quote-italic">From the inside out.</div>
            </div>

            <a
              href={doctorData.contact.verifiedInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-pill link-with-arrow"
            >
              <span>Follow on Instagram</span>
              <span className="arrow-icon">↗</span>
            </a>
          </div>

          {/* Column 2: Explore */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">Explore</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/the-doctor">Meet Dr. Sethi</Link>
              </li>
              <li>
                <Link href="/conditions">Conditions &amp; care</Link>
              </li>
              <li>
                <Link href="/procedures">GI investigations</Link>
              </li>
              <li>
                <Link href="/blog">Blog &amp; articles</Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openBooking('General Consultation')}
                  className="footer-link-btn"
                >
                  Plan your appointment
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Condition Guides */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">Condition Guides</h4>
            <ul className="footer-links-list">
              {(doctorData.doctor?.conditions || []).slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link href={`/conditions/${c.slug}`}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Consultations */}
          <div className="footer-contact-col">
            <h4 className="footer-col-title">Contact &amp; Consultations</h4>
            <div className="contact-doctor-name">{doctorData.doctor.fullName}</div>
            <div className="contact-doctor-title">{doctorData.doctor.primaryTitle}</div>

            <div className="contact-sub-label">Booking &amp; WhatsApp Desks</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '6px' }}>
              <a
                href="tel:+918093685878"
                className="contact-phone-link link-with-arrow"
              >
                <span>Hospital: +91 80936 85878</span>
                <span className="arrow-icon">↗</span>
              </a>
              <a
                href="tel:+917683931235"
                className="contact-phone-link link-with-arrow"
              >
                <span>Clinic: +91 76839 31235</span>
                <span className="arrow-icon">↗</span>
              </a>
            </div>

            <div style={{ marginTop: '10px', marginBottom: '8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => openBooking('General Consultation')}
                className="footer-cta-btn"
              >
                <span>Book a consultation</span>
                <span className="arrow-icon">↗</span>
              </button>
            </div>
          </div>

          {/* Extended Full-Width Timings Card spanning the blank horizontal row on desktop & tablet */}
          <div className="contact-note-card footer-timings-extended">
            <div className="footer-timings-extended-header">
              <strong className="contact-timings-title" style={{ marginBottom: 0 }}>
                Hospital &amp; Clinic Timings • Bhubaneswar, Odisha
              </strong>
              <span className="footer-timings-badge">Monday – Saturday Consultations</span>
            </div>

            <div className="footer-timings-extended-grid">
              <div className="footer-timing-col">
                <div className="timing-line">
                  • <strong>Apollo Hospitals OPD:</strong> Mon – Sat: 10:00 AM – 5:00 PM
                </div>
                <div className="timing-line" style={{ opacity: 0.92 }}>
                  Booking &amp; WhatsApp:{' '}
                  <a href="tel:+918093685878" style={{ color: '#ffffff', fontWeight: 700, textDecoration: 'none' }}>
                    +91 80936 85878
                  </a>
                  {' · '}
                  <a href="https://wa.me/918093685878" target="_blank" rel="noopener noreferrer" style={{ color: '#ffe8a3', textDecoration: 'underline', fontWeight: 600 }}>
                    WhatsApp Hospital ↗
                  </a>
                </div>
              </div>

              <div className="footer-timing-col">
                <div className="timing-line">
                  • <strong>Clinic Chamber (Mon – Sat):</strong> 8:30 AM – 10:00 AM &amp; 6:30 PM – 8:30 PM
                </div>
                <div className="timing-line" style={{ opacity: 0.92 }}>
                  Booking &amp; WhatsApp:{' '}
                  <a href="tel:+917683931235" style={{ color: '#ffffff', fontWeight: 700, textDecoration: 'none' }}>
                    +91 76839 31235
                  </a>
                  {' · '}
                  <a href="https://wa.me/917683931235" target="_blank" rel="noopener noreferrer" style={{ color: '#ffe8a3', textDecoration: 'underline', fontWeight: 600 }}>
                    WhatsApp Clinic ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-bottom-left">
            <span>© 2026 Dr. Sushant Kumar Sethi</span>
          </div>

          <div className="footer-bottom-center">
            <span>Senior Consultant • Professional profile</span>
          </div>

          <div className="footer-bottom-right">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="back-to-top-btn link-with-arrow"
            >
              <span>Back to top</span>
              <span className="arrow-icon">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
