import React, { useState } from 'react';
import { TYPOGRAPHY_STYLES } from '../data/designTokens';

export const TypographyPage: React.FC = () => {
  const [linkTreatment, setLinkTreatment] = useState<'neutral' | 'blue'>('blue');

  return (
    <div className="ds-page">
      <header className="ds-page-header">
        <div>
          <p className="ds-page-kicker">Foundations · Figma Node 1:5761 (Typography 1:5872)</p>
          <h1 className="ds-page-title">Typography</h1>
          <p className="ds-page-subtitle">
            Primary typeface <strong>Fira Sans</strong> across Light (300), Medium (500), SemiBold (600), and
            Black (900) weights.
          </p>
        </div>
      </header>

      {/* Weight Specimens */}
      <section className="ds-card" aria-labelledby="weights-title">
        <h2 id="weights-title" className="ds-section-title">
          Fira Sans Weights
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
          }}
        >
          {[
            { weight: 300, label: 'Light · 300', usage: 'Body copy, Overline' },
            { weight: 500, label: 'Medium · 500', usage: 'H1, H5, UI-Text (old)' },
            { weight: 600, label: 'SemiBold · 600', usage: 'Subheadings, labels' },
            { weight: 900, label: 'Black · 900', usage: 'H2–H4, Bold body, UI-Text' },
          ].map((w) => (
            <div
              key={w.weight}
              style={{
                padding: '18px',
                borderRadius: '8px',
                border: '1px solid var(--stroke-base-weak)',
                background: 'var(--bg-light-grey)',
              }}
            >
              <div style={{ fontSize: '36px', fontWeight: w.weight, lineHeight: 1.1 }}>Aa Bb</div>
              <div style={{ fontWeight: 600, fontSize: '14px', marginTop: '10px' }}>{w.label}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-weak)' }}>{w.usage}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Type Scale */}
      <section className="ds-card" aria-labelledby="type-scale-title">
        <h2 id="type-scale-title" className="ds-section-title">
          Type Scale &amp; Line Heights
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {TYPOGRAPHY_STYLES.map((style) => (
            <div
              key={style.role}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(210px, 260px) 1fr',
                gap: '16px',
                alignItems: 'baseline',
                paddingBottom: '18px',
                borderBottom: '1px solid var(--stroke-base-weak)',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-strong)' }}>{style.role}</div>
                <div className="ds-mono" style={{ fontSize: '12px', color: 'var(--text-weak)', marginTop: '4px' }}>
                  {style.sizePx}px / {style.lineHeightPx}px · {style.weightLabel}
                </div>
              </div>
              <div
                style={{
                  fontSize: `${style.sizePx}px`,
                  lineHeight: `${style.lineHeightPx}px`,
                  fontWeight: style.weight,
                  color: 'var(--text-strong)',
                  textTransform: style.role === 'Overline' ? 'uppercase' : 'none',
                  letterSpacing: style.role === 'Overline' ? '0.06em' : '0',
                }}
              >
                {style.sample}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Body Copy + Bold + Link Treatment from Figma node 1:7174–1:7178 */}
      <section className="ds-card" aria-labelledby="body-specimens-title">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <h2 id="body-specimens-title" className="ds-section-title" style={{ margin: 0 }}>
            Body Copy &amp; Inline Link Specifications
          </h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() => setLinkTreatment('blue')}
              aria-pressed={linkTreatment === 'blue'}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid var(--stroke-base-weak)',
                background: linkTreatment === 'blue' ? 'var(--ace-blue-main)' : 'var(--neutral-inverse)',
                color: linkTreatment === 'blue' ? '#ffffff' : 'var(--text-strong)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Main Blue (#29728E)
            </button>
            <button
              type="button"
              onClick={() => setLinkTreatment('neutral')}
              aria-pressed={linkTreatment === 'neutral'}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid var(--stroke-base-weak)',
                background: linkTreatment === 'neutral' ? 'var(--text-strong)' : 'var(--neutral-inverse)',
                color: linkTreatment === 'neutral' ? '#ffffff' : 'var(--text-strong)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Neutral (#333333)
            </button>
          </div>
        </div>

        <p style={{ fontSize: '16px', lineHeight: '22.4px', fontWeight: 300, color: '#333333', maxWidth: '720px' }}>
          Body copy set in Light (#333333).{' '}
          <strong style={{ fontWeight: 400, color: linkTreatment === 'blue' ? '#29728E' : '#333333' }}>
            Bold text in Regular ({linkTreatment === 'blue' ? '#29728E' : '#333333'})
          </strong>{' '}
          and{' '}
          <a
            href="#typography-link-preview"
            onClick={(e) => e.preventDefault()}
            style={{
              fontWeight: 400,
              textDecoration: 'underline',
              color: linkTreatment === 'blue' ? '#29728E' : '#333333',
            }}
          >
            Link text in Regular and underline ({linkTreatment === 'blue' ? '#29728E' : '#333333'})
          </a>
          .
        </p>

        <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--stroke-base-weak)', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', color: 'var(--text-weak)' }}>
          <div><strong style={{ color: 'var(--text-strong)' }}>Headline Range (Node 1:7173):</strong> Medium (500) to Bold/Black (900)</div>
          <div><strong style={{ color: 'var(--text-strong)' }}>5 Body/Link Variants (Nodes 1:7174–1:7178):</strong> Light body + Regular bold (#333333 or #29728E) + Regular or Light underlined link (#333333 or #29728E)</div>
        </div>
      </section>
    </div>
  );
};
