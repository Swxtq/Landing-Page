'use client';

import { getColors } from '@/lib/colors';
import { useDarkMode } from '@/lib/useDarkMode';
import { useState } from 'react';
import { Particles } from './particles';
import { FaBoltLightning, FaShield, FaFileLines, FaGear, FaWrench} from 'react-icons/fa6';
import { FiTarget } from 'react-icons/fi';
import Link from 'next/link';
import { BookingModal } from './booking-modal';

export default function Home() {
  const { isDark, toggleDarkMode, isMounted } = useDarkMode();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  
  if (!isMounted) return null;
  
  const c = getColors(isDark);

  return (
    <div style={{ backgroundColor: c.background, color: c.text, transition: 'all 0.3s ease' }}>
        <Particles primaryColor={c.primary} />
        <div style={{ position: 'relative', zIndex: 1 }}>
        <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50" style={{ 
          backgroundColor: `${c.surface}dd`,
          backdropFilter: 'blur(10px)',
          borderRadius: '8px',
          padding: '0',
          width: 'calc(100% - 16px)',
          maxWidth: '95%',
          border: `1.5px solid ${c.border}`,
          boxShadow: `0 4px 12px rgba(0, 0, 0, 0.1)`
        }}>
          <div className="px-4 md:px-8 py-2 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: c.primary }}>
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="9" x2="15" y2="9"></line>
                <line x1="9" y1="15" x2="15" y2="15"></line>
              </svg>
              <div className="text-base md:text-lg font-bold" style={{ color: c.primary }}>SoftwareCo</div>
            </div>
            <div className="hidden md:flex gap-6 text-sm">
              <a href="#hero" className="hover:transition" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Problem</a>
              <a href="#solution" className="hover:transition" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Solution</a>
              <a href="#proof" className="hover:transition" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Proof</a>
              <a href="#cta" className="hover:transition" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>CTA</a>
            </div>
            <div className="flex gap-2 md:gap-3 items-center">
              <button 
                onClick={toggleDarkMode}
                className="p-1 md:p-1.5 rounded-lg hover:opacity-80 transition"
                style={{ backgroundColor: c.border }}
                title="Toggle dark mode"
              >
                {isDark ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: c.text }}>
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: c.text }}>
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                  </svg>
                )}
              </button>
              <button className="hidden md:block text-white px-3 md:px-4 py-1 md:py-1.5 rounded-lg text-xs md:text-sm" style={{ backgroundColor: c.primary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = c.primaryDark} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = c.primary}>
                Get Started
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-xl p-1"
                style={{ color: c.text }}
              >
                ☰
              </button>
            </div>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden border-t" style={{ borderColor: c.border, backgroundColor: `${c.surface}` }}>
              <div className="px-4 py-3 space-y-2 text-sm">
                <a 
                  href="#hero" 
                  className="block py-2 px-2 rounded hover:opacity-80" 
                  style={{ color: c.textSecondary, backgroundColor: c.border + '20' }}
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={(e) => e.currentTarget.style.color = c.text}
                  onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}
                >
                  Problem
                </a>
                <a 
                  href="#solution" 
                  className="block py-2 px-2 rounded hover:opacity-80" 
                  style={{ color: c.textSecondary, backgroundColor: c.border + '20' }}
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={(e) => e.currentTarget.style.color = c.text}
                  onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}
                >
                  Solution
                </a>
                <a 
                  href="#proof" 
                  className="block py-2 px-2 rounded hover:opacity-80" 
                  style={{ color: c.textSecondary, backgroundColor: c.border + '20' }}
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={(e) => e.currentTarget.style.color = c.text}
                  onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}
                >
                  Proof
                </a>
                <a 
                  href="#cta" 
                  className="block py-2 px-2 rounded hover:opacity-80" 
                  style={{ color: c.textSecondary, backgroundColor: c.border + '20' }}
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={(e) => e.currentTarget.style.color = c.text}
                  onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}
                >
                  CTA
                </a>
                <button 
                  className="w-full text-white px-3 py-2 rounded-lg text-xs mt-2" 
                  style={{ backgroundColor: c.primary, cursor: 'pointer' }}
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = c.primaryDark}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = c.primary}
                >
                  Get Started
                </button>
              </div>
            </div>
          )}
</nav>
        {/* Main Content Area */} 
        <div style={{ minHeight: '100vh', paddingTop: '80px', paddingBottom: '250px' }}>
          
          {/* 1. HERO SECTION (Problem) */}
          <section id="hero" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ maxWidth: '700px', position: 'relative', zIndex: 1 }}>
              <div style={{ marginBottom: '40px' }}>
                <span style={{ 
                  display: 'inline-block',
                  padding: '8px 16px',
                  backgroundColor: `${c.primary}15`,
                  color: c.primary,
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  border: `1px solid ${c.primary}30`,
                  marginBottom: '24px'
                }}>
                  The Problem
                </span>
              </div>
              <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', fontWeight: '700', marginBottom: '24px', lineHeight: '1.1', letterSpacing: '-0.5px' }}>
                Got an idea but no working product?
              </h1>
              <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: c.textSecondary, marginBottom: '40px', lineHeight: '1.6' }}>
                Most founders struggle to go from concept to reality. You need a partner who can execute fast and deliver results.
              </p>
              <a href="#cta" style={{ 
                display: 'inline-block',
                padding: '12px 32px',
                backgroundColor: c.primary,
                color: 'white',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                border: `1.5px solid ${c.primary}`,
                fontSize: '0.95rem'
              }} onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = c.primaryDark;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }} onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = c.primary;
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                Let's talk
              </a>
            </div>
          </section>

          {/* 2. SOLUTION SECTION */}
          <section id="solution" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px' }}>
            <div style={{ maxWidth: '700px', textAlign: 'center' }}>
              <div style={{ marginBottom: '40px' }}>
                <span style={{ 
                  display: 'inline-block',
                  padding: '8px 16px',
                  backgroundColor: `${c.primary}15`,
                  color: c.primary,
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  border: `1px solid ${c.primary}30`,
                  marginBottom: '24px'
                }}>
                  The Solution
                </span>
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: '700', marginBottom: '32px', lineHeight: '1.1' }}>
                Production-ready MVPs in weeks, not months
              </h2>
              <p style={{ fontSize: '1.1rem', color: c.textSecondary, marginBottom: '48px', lineHeight: '1.8' }}>
                I build MVPs you can <span style={{ color: c.text, fontWeight: '600' }}>launch</span>, <span style={{ color: c.text, fontWeight: '600' }}>test</span>, and <span style={{ color: c.text, fontWeight: '600' }}>acquire users</span> with immediately.
              </p>
              <div style={{ display: 'grid', gap: '16px', marginTop: '48px' }}>
                {[
                  { Icon: FaBoltLightning, text: 'Fully functional & scalable from day one' },
                  { Icon: FiTarget, text: 'Built on proven modern tech stack' },
                  { Icon: FaShield, text: 'Production-grade infrastructure & security' }
                ].map((item, i) => (
                  <div key={i} style={{
                    padding: '16px 24px',
                    backgroundColor: `${c.surface}dd`,
                    border: `1px solid ${c.border}`,
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease'
                  }} onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = `${c.primary}15`;
                    e.currentTarget.style.borderColor = c.primary;
                  }} onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = `${c.surface}dd`;
                    e.currentTarget.style.borderColor = c.border;
                  }}>
                    <item.Icon size={24} style={{ color: c.primary, flexShrink: 0 }} />
                    <span style={{ color: c.text, fontWeight: '500' }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. PROOF SECTION */}
          <section id="proof" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px' }}>
            <div style={{ maxWidth: '1000px', width: '100%' }}>
              <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <span style={{ 
                  display: 'inline-block',
                  padding: '8px 16px',
                  backgroundColor: `${c.primary}15`,
                  color: c.primary,
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  border: `1px solid ${c.primary}30`,
                  marginBottom: '24px'
                }}>
                  Why Work With Me
                </span>
                <h2 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: '700', marginTop: '24px', lineHeight: '1.1' }}>
                  Proven track record & process
                </h2>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
                {[
                  {
                    Icon: FaFileLines,
                    title: 'Portfolio',
                    desc: '5+ MVPs launched. 95% client retention. Products generating revenue.',
                    hasLink: true
                  },
                  {
                    Icon: FaGear,
                    title: 'Process',
                    desc: 'Weekly demos. You lead decisions. Agile sprints. Fast feedback loops.',
                  },
                  {
                    Icon: FaWrench,
                    title: 'Tech Stack',
                    desc: 'React, Next.js, TypeScript, Node.js, PostgreSQL, AWS. Enterprise-grade.',
                  }
                ].map((item, i) => (
                  <div key={i} style={{
                    padding: '40px 32px',
                    backgroundColor: `${c.surface}dd`,
                    borderRadius: '12px',
                    border: `1.5px solid ${c.border}`,
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column'
                  }} onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = `${c.primary}10`;
                    e.currentTarget.style.borderColor = c.primary;
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }} onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = `${c.surface}dd`;
                    e.currentTarget.style.borderColor = c.border;
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}>
                    <item.Icon size={40} style={{ marginBottom: '16px', color: c.primary }} />
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '12px', color: c.text }}>
                      {item.title}
                    </h3>
                    <p style={{ color: c.textSecondary, lineHeight: '1.6', fontSize: '0.95rem', flex: 1 }}>
                      {item.desc}
                    </p>
                    {item.hasLink && (
                      <Link href="/portfolio" style={{
                        marginTop: '16px',
                        color: c.primary,
                        textDecoration: 'none',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        display: 'inline-block'
                      }} onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = '0.8';
                        e.currentTarget.style.transform = 'translateX(4px)';
                      }} onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = '1';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}>
                        View my portfolio →
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. CTA SECTION */}
          <section id="cta" style={{ minHeight: '55vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ maxWidth: '600px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
              <h2 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: '700', marginBottom: '24px', lineHeight: '1.1' }}>
                Book a free strategy called
              </h2>
              <p style={{ fontSize: '1.1rem', color: c.textSecondary, marginBottom: '48px', lineHeight: '1.8' }}>
                30 minutes to explore your idea, discuss the best approach, and create a roadmap to launch.
              </p>
              <button 
                style={{ 
                  padding: '16px 48px',
                  backgroundColor: c.primary, 
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: `0 8px 20px ${c.primary}30`
                }}
                onClick={() => setBookingModalOpen(true)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = c.primaryDark;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 12px 30px ${c.primary}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = c.primary;
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = `0 8px 20px ${c.primary}30`;
                }}
              >
                Schedule now
              </button>
              <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: '0.85rem', color: c.textSecondary, marginBottom: '4px' }}>No commitment</div>
                  <div style={{ fontSize: '0.85rem', color: c.text, fontWeight: '600' }}>100% free</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: c.textSecondary, marginBottom: '4px' }}>Duration</div>
                  <div style={{ fontSize: '0.85rem', color: c.text, fontWeight: '600' }}>30 minutes</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: c.textSecondary, marginBottom: '4px' }}>Ready to discuss</div>
                  <div style={{ fontSize: '0.85rem', color: c.text, fontWeight: '600' }}>Next steps</div>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* Footer */}
        <footer className="fixed bottom-1 left-1/2 transform -translate-x-1/2 z-50" style={{ 
          backgroundColor: `${c.surface}dd`,
          backdropFilter: 'blur(10px)',
          borderRadius: '8px',
          color: c.textSecondary,
          width: 'calc(100% - 16px)',
          maxWidth: '98%',
          border: `1.5px solid ${c.border}`,
          boxShadow: `0 4px 12px rgba(0, 0, 0, 0.1)`,
          padding: '24px 48px',
          transition: 'all 0.3s ease'
        }}>
          <div className="w-full">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-6">
              <div className="text-center">
                <h4 className="font-bold text-sm mb-3" style={{ color: c.text }}>Product</h4>
                <ul className="space-y-2 text-xs list-disc list-inside grid justify-center">
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Features</a></li>
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Pricing</a></li>
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Security</a></li>
                </ul>
              </div>
              <div className="text-center">
                <h4 className="font-bold text-sm mb-3" style={{ color: c.text }}>Company</h4>
                <ul className="space-y-2 text-xs list-disc list-inside grid justify-center">
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>About</a></li>
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Blog</a></li>
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Careers</a></li>
                </ul>
              </div>
              <div className="text-center">
                <h4 className="font-bold text-sm mb-3" style={{ color: c.text }}>Resources</h4>
                <ul className="space-y-2 text-xs list-disc list-inside grid justify-center">
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Docs</a></li>
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>API</a></li>
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Support</a></li>
                </ul>
              </div>
              <div className="text-center">
                <h4 className="font-bold text-sm mb-3" style={{ color: c.text }}>Legal</h4>
                <ul className="space-y-2 text-xs list-disc list-inside grid justify-center">
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Privacy</a></li>
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Terms</a></li>
                  <li><a href="#" style={{ color: c.textSecondary, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = c.text} onMouseLeave={(e) => e.currentTarget.style.color = c.textSecondary}>Cookies</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-4 text-center text-xs" style={{ borderTop: `1px solid ${c.border}` }}>
              <p>&copy; 2026 SoftwareCo. All rights reserved.</p>
            </div>
          </div>
        </footer>
        </div>

        <BookingModal 
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          primaryColor={c.primary}
          surfaceColor={c.surface}
          textColor={c.text}
          textSecondaryColor={c.textSecondary}
          borderColor={c.border}
        />
      
    </div>
  );
}
