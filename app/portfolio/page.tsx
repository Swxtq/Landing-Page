'use client';

import { getColors } from '@/lib/colors';
import { useDarkMode } from '@/lib/useDarkMode';
import Link from 'next/link';
import { Particles } from '../particles';

export default function Portfolio() {
  const { isDark, toggleDarkMode, isMounted } = useDarkMode();
  
  if (!isMounted) return null;
  
  const c = getColors(isDark);

  const projects = [
    {
      title: 'TechFlow',
      description: 'Automation platform for workflow management',
      tech: 'React, Node.js, PostgreSQL',
      users: '5K+',
      status: 'Live'
    },
    {
      title: 'DataViz',
      description: 'Real-time analytics dashboard for startups',
      tech: 'Next.js, TypeScript, AWS',
      users: '2K+',
      status: 'Live'
    },
    {
      title: 'MarketHub',
      description: 'B2B marketplace connecting vendors and buyers',
      tech: 'React, Express, MongoDB',
      users: '8K+',
      status: 'Live'
    },
    {
      title: 'TaskMaster',
      description: 'Collaborative task management tool',
      tech: 'Next.js, PostgreSQL, Redis',
      users: '3K+',
      status: 'Live'
    },
    {
      title: 'FinTrack',
      description: 'Personal finance tracking application',
      tech: 'React, Node.js, PostgreSQL',
      users: '1.5K+',
      status: 'Live'
    },
    {
      title: 'ContentFlow',
      description: 'Content management system for creators',
      tech: 'Next.js, Serverless, S3',
      users: '4K+',
      status: 'Live'
    }
  ];

  return (
    <div style={{ backgroundColor: c.background, color: c.text, minHeight: '100vh' }}>
      <Particles primaryColor={c.primary} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ padding: '40px 20px', textAlign: 'center', paddingTop: '80px' }}>
          <Link href="/" style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            padding: '8px 16px',
            backgroundColor: `${c.surface}dd`,
            color: c.textSecondary,
            borderRadius: '8px',
            textDecoration: 'none',
            fontSize: '0.9rem',
            border: `1px solid ${c.border}`,
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }} onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = `${c.primary}15`;
            e.currentTarget.style.color = c.primary;
          }} onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = `${c.surface}dd`;
            e.currentTarget.style.color = c.textSecondary;
          }}>
            ← Back
          </Link>
          
          <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '16px', lineHeight: '1.1' }}>
            My Portfolio
          </h1>
          <p style={{ fontSize: '1.1rem', color: c.textSecondary, maxWidth: '600px', margin: '0 auto' }}>
            A collection of MVPs I've built and shipped. Each project launched in weeks, not months.
          </p>
        </div>

        {/* Projects Grid */}
        <div style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {projects.map((project, i) => (
              <div key={i} style={{
                padding: '32px',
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: c.text, margin: 0 }}>
                    {project.title}
                  </h3>
                  <span style={{
                    padding: '4px 12px',
                    backgroundColor: `${c.primary}20`,
                    color: c.primary,
                    borderRadius: '16px',
                    fontSize: '0.75rem',
                    fontWeight: '600'
                  }}>
                    {project.status}
                  </span>
                </div>

                <p style={{ color: c.textSecondary, fontSize: '0.95rem', marginBottom: '16px', flex: 1, lineHeight: '1.6' }}>
                  {project.description}
                </p>

                <div style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: `1px solid ${c.border}` }}>
                  <p style={{ color: c.textSecondary, fontSize: '0.85rem', margin: 0 }}>
                    <strong>Tech Stack:</strong> {project.tech}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', color: c.textSecondary }}>
                    <strong style={{ color: c.text }}>{project.users}</strong> active users
                  </span>
                  <a href="#" style={{
                    color: c.primary,
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    cursor: 'pointer'
                  }} onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = '0.8';
                  }} onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = '1';
                  }}>
                    View →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div style={{
          padding: '80px 20px',
          textAlign: 'center',
          maxWidth: '700px',
          margin: '0 auto'
        }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '16px' }}>
            Interested in working together?
          </h2>
          <p style={{ fontSize: '1.1rem', color: c.textSecondary, marginBottom: '32px' }}>
            Let's discuss your idea and create something amazing.
          </p>
          <Link href="/#cta" style={{
            display: 'inline-block',
            padding: '12px 32px',
            backgroundColor: c.primary,
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }} onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = c.primaryDark;
            e.currentTarget.style.transform = 'translateY(-2px)';
          }} onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = c.primary;
            e.currentTarget.style.transform = 'translateY(0)';
          }}>
            Schedule a call
          </Link>
        </div>
      </div>
    </div>
  );
}
