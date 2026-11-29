'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { doctorData } from '../../data/doctorData';
import { useAppointment, getConsultationMailto } from '../../components/AppointmentContext';
import { MedicalEcgLine, HepaticCellLattice, MedicalCrossSparkle } from '../../components/MedicalAccents';

export default function ProceduresPage() {
  const { openBooking } = useAppointment();

  return (
    <div className="procedures-page" style={{ padding: '40px 0 100px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <span>Procedures</span>
        </nav>

        {/* Hero Section */}
        <div className="doc-split-grid" style={{ position: 'relative', marginBottom: '80px', alignItems: 'flex-start' }}>
          <MedicalEcgLine style={{ position: 'absolute', top: '-10px', right: '5%' }} />
          <div>
            <div className="eyebrow-wrap">
              <span className="eyebrow-line"></span>
              <span className="eyebrow-text">INFORMED, BEFORE YOU BEGIN</span>
            </div>

            <h1 className="doctor-hero-h1">
              Know the reason.<br />Understand the next step.
            </h1>
          </div>

          <div>
            <p className="doc-section-lead" style={{ marginBottom: '1.25rem' }}>
              Dr. Sethi completed advanced fellowship training in Therapeutic Endoscopy, EUS, and ERCP at the prestigious Asian Institute of Gastroenterology (AIG), Hyderabad.
            </p>
            <p className="doc-section-lead" style={{ marginBottom: '1.5rem' }}>
              These clinical procedure guides provide essential clarity before your investigation. Suitability is established during your consultation, with procedures performed in Apollo Hospitals&apos; advanced endoscopy suites.
            </p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.92rem', color: 'var(--color-text-body)' }}>
              <li>• Why is this endoscopic investigation indicated?</li>
              <li>• What are the clinical benefits, safety measures, and alternatives?</li>
              <li>• How should I prepare (fasting, bowel prep, or medication adjustments)?</li>
              <li>• When and how will the high-definition findings and biopsy results be explained?</li>
            </ul>
          </div>
        </div>

        {/* Detailed Procedures List with Real Endoscopy Photography */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '80px', marginBottom: '80px' }}>
          {doctorData.doctor.procedures.map((proc) => (
            <div
              key={proc.number}
              className="procedure-step-row"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(80px, 110px) 1fr',
                gap: '40px',
                borderTop: '1px solid var(--color-border-light)',
                paddingTop: '50px'
              }}
            >
              <div className="proc-step-num" style={{ fontSize: '3.5rem', fontStyle: 'italic', fontWeight: 300, color: 'var(--color-olive-dark, #283618)', lineHeight: 1 }}>
                {proc.number}
              </div>

              <div>
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-olive-dark, #283618)', fontWeight: 600, marginBottom: '10px' }}>
                  {proc.categoryTag}
                </div>

                <h2 style={{ fontSize: '2.2rem', color: 'var(--color-heading)', marginBottom: '22px' }}>
                  {proc.title}
                </h2>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '32px',
                  alignItems: 'start',
                  marginBottom: '28px'
                }}>
                  <div>
                    <p style={{ fontSize: '1.02rem', lineHeight: 1.7, color: 'var(--color-text-body)', marginBottom: '16px', fontWeight: 500 }}>
                      {proc.lead}
                    </p>
                    <p style={{ fontSize: '0.98rem', lineHeight: 1.7, color: 'var(--color-text-body)', marginBottom: '22px' }}>
                      {proc.description}
                    </p>

                    {proc.preparation && (
                      <div style={{
                        borderLeft: '3px solid var(--color-olive-dark, #283618)',
                        padding: '14px 18px',
                        backgroundColor: 'rgba(244, 241, 234, 0.7)',
                        borderRadius: '0 12px 12px 0',
                        fontSize: '0.88rem',
                        marginBottom: '24px'
                      }}>
                        <div style={{ fontWeight: 600, color: 'var(--color-heading)', marginBottom: '4px' }}>
                          Procedure Preparation &amp; Protocol
                        </div>
                        <div style={{ color: 'var(--color-text-body)', lineHeight: 1.5 }}>
                          {proc.preparation}
                        </div>
                      </div>
                    )}

                    <div>
                      <button
                        type="button"
                        onClick={() => openBooking(proc.title)}
                        className="btn btn-primary"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                      >
                        <span>Schedule {proc.title.split(' ')[0]} Consultation</span>
                        <span className="arrow-icon">↗</span>
                      </button>
                    </div>
                  </div>

                  {proc.image && (
                    <div style={{
                      borderRadius: '20px',
                      overflow: 'hidden',
                      border: '1px solid rgba(40, 54, 24, 0.16)',
                      background: '#ffffff',
                      boxShadow: '0 10px 30px rgba(40, 54, 24, 0.08)'
                    }}>
                      <div style={{ position: 'relative', width: '100%', height: '260px' }}>
                        <Image
                          src={proc.image}
                          alt={`${proc.title} - Advanced Endoscopy Suite`}
                          fill
                          sizes="(max-width: 768px) 100vw, 500px"
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                      <div style={{
                        padding: '12px 16px',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--color-olive-dark, #283618)',
                        background: 'rgba(250, 248, 245, 0.95)',
                        borderTop: '1px solid rgba(40, 54, 24, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}>
                        <span>•</span>
                        <span>ADVANCED ENDOSCOPY SUITE • APOLLO HOSPITALS</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div style={{
          borderTop: '1px solid var(--color-border-light)',
          paddingTop: '60px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px'
        }}>
          <div>
            <div className="eyebrow-wrap">
              <span className="eyebrow-line"></span>
              <span className="eyebrow-text">YOUR NEXT CHAPTER IN HEALTH</span>
            </div>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--color-heading)' }}>
              Let&apos;s find a clearer way forward.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openBooking('Specialist Procedures Consultation')}
            className="btn btn-primary"
          >
            <span>Arrange a consultation</span>
            <span className="arrow-icon">↗</span>
          </button>
        </div>
      </div>
    </div>
  );
}
