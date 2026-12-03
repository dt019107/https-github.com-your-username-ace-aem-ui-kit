import React from 'react';
import { FIGMA_PAGES, type FigmaPageId } from '../data/designTokens';

interface CoverPageProps {
  onNavigate: (page: FigmaPageId) => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({ onNavigate }) => {
  return (
    <div className="ds-page">
      {/* Exact recreation of Figma Cover (node 1:143 / 1:144) */}
      <section
        aria-label="ACE AEM UI Kit Cover"
        style={{
          position: 'relative',
          borderRadius: '16px',
          overflow: 'hidden',
          minHeight: '540px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 56px 44px',
          background: 'linear-gradient(180deg, #296cef 0%, #163a80 100%)',
          color: '#ffffff',
          boxShadow: 'var(--shadow-overlay)',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url("./assets/cover/pattern.png")',
            backgroundSize: '22.4px 22.4px',
            mixBlendMode: 'screen',
            opacity: 0.7,
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#ffc53d',
                border: '2px solid #ffc53d',
                borderRadius: '48px',
                padding: '10px 24px',
                color: '#282828',
                fontWeight: 600,
                fontSize: '18px',
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
              }}
            >
              In Progress
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '880px' }}>
            <h1
              style={{
                margin: 0,
                fontSize: 'clamp(42px, 6vw, 84px)',
                lineHeight: 1.05,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: '#ffffff',
              }}
            >
              ACE AEM UI Kit
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: 'clamp(18px, 2.2vw, 28px)',
                lineHeight: 1.35,
                fontWeight: 400,
                color: 'rgba(255, 255, 255, 0.85)',
              }}
            >
              Layout composition, sizes, typography, colors, navigation, buttons, cards, accordions, etc.
            </p>
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 1, paddingTop: '36px' }}>
          <img
            src="./assets/cover/ace-logo.svg"
            alt="ACE Auto Club Europa"
            width={168}
            height={41}
            style={{ width: '168px', height: 'auto' }}
          />
        </div>
      </section>

      {/* Design System Index mirroring all 9 Figma pages */}
      <section className="ds-card" aria-labelledby="ds-index-heading">
        <h2 id="ds-index-heading" className="ds-section-title">
          Design System Pages (9 Figma Canvases)
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '16px',
          }}
        >
          {FIGMA_PAGES.map((page, index) => (
            <button
              key={page.id}
              type="button"
              onClick={() => onNavigate(page.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '8px',
                padding: '18px',
                borderRadius: '8px',
                border: '1px solid var(--stroke-base-weak)',
                background: 'var(--bg-light-grey)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span className="ds-mono" style={{ color: 'var(--text-weak)', fontWeight: 600 }}>
                  {String(index + 1).padStart(2, '0')} · {page.group}
                </span>
                <span className="ds-mono" style={{ color: 'var(--text-disabled)' }}>
                  {page.nodeId}
                </span>
              </div>
              <span style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-strong)' }}>
                {page.label}
              </span>
              <span style={{ fontSize: '13px', color: 'var(--text-weak)' }}>
                Figma page: <span className="ds-mono">{page.figmaPageName}</span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
