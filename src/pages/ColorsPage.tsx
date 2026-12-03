import React, { useState } from 'react';
import { COLOR_SWATCHES, type ColorSwatch } from '../data/designTokens';

const GROUPS: ColorSwatch['group'][] = [
  'Primary',
  'Secondary',
  'Special & Status',
  'Neutrals & Surfaces',
  'Documentation',
];

export const ColorsPage: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1400);
  };

  return (
    <div className="ds-page">
      <header className="ds-page-header">
        <div>
          <p className="ds-page-kicker">Foundations · Figma Node 1:2544 (Color Palette 1:3268)</p>
          <h1 className="ds-page-title">Color Palette</h1>
          <p className="ds-page-subtitle">
            Corporate Red, Main &amp; Members Blue, secondary accents, semantic status tokens, neutrals, and
            documentation annotation colors. Click any swatch to copy its hex value.
          </p>
        </div>
        {copiedHex && (
          <div
            role="status"
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              background: 'var(--text-strong)',
              color: '#ffffff',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            Copied {copiedHex}
          </div>
        )}
      </header>

      {GROUPS.map((group) => {
        const items = COLOR_SWATCHES.filter((s) => s.group === group);
        return (
          <section key={group} className="ds-card" aria-labelledby={`color-group-${group}`}>
            <h2 id={`color-group-${group}`} className="ds-section-title">
              {group}
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
                gap: '16px',
              }}
            >
              {items.map((swatch) => (
                <button
                  key={`${swatch.group}-${swatch.name}`}
                  type="button"
                  onClick={() => handleCopy(swatch.hex)}
                  aria-label={`Copy ${swatch.name} (${swatch.hex})`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: 0,
                    overflow: 'hidden',
                    borderRadius: '8px',
                    border: '1px solid var(--stroke-base-weak)',
                    background: 'var(--neutral-inverse)',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div
                    style={{
                      height: '88px',
                      width: '100%',
                      backgroundColor: swatch.hex,
                      borderBottom: '1px solid var(--stroke-base-weak)',
                    }}
                  />
                  <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 600, fontSize: '15px', color: 'var(--text-strong)' }}>
                        {swatch.name}
                      </span>
                      <span className="ds-mono" style={{ fontWeight: 600, color: 'var(--text-strong)' }}>
                        {swatch.hex}
                      </span>
                    </div>
                    <span className="ds-mono" style={{ fontSize: '12px', color: 'var(--text-weak)' }}>
                      {swatch.token}
                    </span>
                    <span style={{ fontSize: '13px', color: 'var(--text-weak)', marginTop: '4px' }}>
                      {swatch.notes}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        );
      })}

      <section className="ds-card" aria-labelledby="semantic-shadows-title">
        <h2 id="semantic-shadows-title" className="ds-section-title">
          Semantic Text &amp; Elevation Shadows
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '20px', borderRadius: '8px', background: 'var(--bg-base)', boxShadow: 'var(--shadow-raised)', border: '1px solid var(--stroke-base-weak)' }}>
            <div className="ds-mono" style={{ fontWeight: 600 }}>Shadow/Raised</div>
            <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--text-weak)' }}>
              Buttons, cards, and raised UI surfaces.
            </p>
          </div>
          <div style={{ padding: '20px', borderRadius: '8px', background: 'var(--neutral-inverse)', boxShadow: 'var(--shadow-overlay)', border: '1px solid var(--stroke-base-weak)' }}>
            <div className="ds-mono" style={{ fontWeight: 600 }}>Shadow/Overlay</div>
            <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--text-weak)' }}>
              Mega-menus, search dropdowns, and popovers.
            </p>
          </div>
          <div style={{ padding: '20px', borderRadius: '8px', background: 'var(--neutral-inverse)', boxShadow: 'var(--shadow-active)', border: '1px solid var(--stroke-focus)' }}>
            <div className="ds-mono" style={{ fontWeight: 600 }}>Style/Active (Focus Ring)</div>
            <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--text-weak)' }}>
              Active input &amp; focus ring (<code>#00699433</code>).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
