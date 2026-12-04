'use client';

import React, { useEffect, useState } from 'react';
import { doctorData } from '../data/doctorData';

export default function SitePreloader() {
  const [phase, setPhase] = useState('enter'); // 'enter' -> 'exit' -> 'done'

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setPhase('exit');
    }, 3150);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 4000);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`site-preloader ${phase === 'exit' ? 'is-exiting' : ''}`}
      role="status"
      aria-label="Loading Dr. Sushant Kumar Sethi clinical profile"
    >
      <div className="preloader-backdrop-glow" aria-hidden="true" />

      <div className="preloader-center-stack">
        {/* Crisp High-DPI Vector Crest matching the original S+ Logo */}
        <div className="preloader-logo-wrap">
          <div className="preloader-ring-pulse" aria-hidden="true" />
          <svg
            viewBox="0 0 140 140"
            width="124"
            height="124"
            className="preloader-logo-svg"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="crestFill" cx="50%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#f8fbf3" />
                <stop offset="100%" stopColor="#eaf2df" />
              </radialGradient>
              <linearGradient id="oliveStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3d5620" />
                <stop offset="50%" stopColor="#5a7b32" />
                <stop offset="100%" stopColor="#2d4117" />
              </linearGradient>
            </defs>

            {/* Main Circular Crest */}
            <circle
              cx="66"
              cy="72"
              r="52"
              fill="url(#crestFill)"
              stroke="url(#oliveStroke)"
              strokeWidth="5.5"
            />

            {/* Letter S matching original logo mark */}
            <text
              x="66"
              y="91"
              textAnchor="middle"
              fill="#081636"
              fontFamily="var(--font-heading), Quicksand, sans-serif"
              fontSize="56"
              fontWeight="700"
              letterSpacing="-1"
            >
              S
            </text>

            {/* Medical Plus (+) Accent cleanly rendered in HD */}
            <g transform="translate(107, 17)">
              <rect x="6" y="0" width="4.4" height="16.4" rx="2.2" fill="#3d5620" />
              <rect x="0" y="6" width="16.4" height="4.4" rx="2.2" fill="#3d5620" />
            </g>
          </svg>
        </div>

        {/* Doctor Name, Credentials & Designation */}
        <div className="preloader-identity">
          <div className="preloader-eyebrow">APOLLO HOSPITALS • BHUBANESWAR</div>
          <h2 className="preloader-name">{doctorData.doctor.fullName}</h2>
          <div className="preloader-degrees">
            {doctorData.doctor.degrees.join('  •  ')}
          </div>
          <div className="preloader-designation">
            Senior Consultant &amp; Head of Academics
          </div>
          <div className="preloader-speciality">
            {doctorData.doctor.speciality}
          </div>
        </div>

        {/* Fine Hairline 4s Progress Bar */}
        <div className="preloader-progress-track" aria-hidden="true">
          <div className="preloader-progress-fill" />
        </div>
      </div>
    </div>
  );
}
