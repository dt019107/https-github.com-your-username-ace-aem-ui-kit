import React from 'react';
import { AceLogo, type AceLogoVariation } from '../components/AceLogo';

const VARIANTS: { variation: AceLogoVariation; allowed: boolean; dimensions: string; note: string }[] = [
  { variation: 'Full - 24', allowed: true, dimensions: '97.94 × 24px', note: 'Compact header & navigation bar lockup' },
  { variation: 'Full - Primitive', allowed: true, dimensions: '207.53 × 50.94px', note: 'Primary full-size brand lockup' },
  { variation: 'Full - One Color', allowed: false, dimensions: '208 × 51px', note: 'Disallowed in AEM UI Kit' },
  { variation: 'Medium', allowed: false, dimensions: '115.03 × 50.94px', note: 'Disallowed simplified variant' },
  { variation: 'Medium - One Color', allowed: false, dimensions: '114 × 51px', note: 'Disallowed simplified variant' },
  { variation: 'Small', allowed: false, dimensions: '99.25 × 40.71px', note: 'Disallowed simplified variant' },
  { variation: 'Minimal', allowed: false, dimensions: '87.16 × 33.15px', note: 'Disallowed simplified variant' },
  { variation: 'Minimal - BW', allowed: false, dimensions: '87.16 × 33.15px', note: 'Disallowed simplified variant' },
];

export const LogoPage: React.FC = () => {
  return (
    <div className="ds-page">
      <header className="ds-page-header">
        <div>
          <p className="ds-page-kicker">Foundations · Figma Node 1:9076 (ACE Logo 1:9107)</p>
          <h1 className="ds-page-title">ACE Logo</h1>
          <p className="ds-page-subtitle">
            The ACE Logo can only be used in <strong>Full</strong>. Simplified and one-color variants are documented
            as disallowed in AEM templates.
          </p>
        </div>
      </header>

      <section className="ds-card" aria-labelledby="logo-allowed-heading">
        <h2 id="logo-allowed-heading" className="ds-section-title">
          Approved Lockups &amp; Claim
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          <div
            style={{
              padding: '28px',
              borderRadius: '8px',
              border: '1px solid var(--stroke-base-weak)',
              background: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--status-success)' }}>
              ✓ APPROVED · LIGHT SURFACE
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <AceLogo variation="Full - Primitive" />
              <span style={{ fontSize: '14px', fontWeight: 300, color: 'var(--text-strong)', maxWidth: '220px' }}>
                Europe&apos;s mobility companion. Far more than roadside assistance.
              </span>
            </div>
          </div>

          <div
            style={{
              padding: '28px',
              borderRadius: '8px',
              background: 'var(--ace-blue-members)',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#52df78' }}>
              ✓ APPROVED · DARK / MEMBERS BLUE SURFACE
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <AceLogo variation="Full - 24" height={36} />
              <span style={{ fontSize: '14px', fontWeight: 300, color: 'var(--text-inverse-strong)' }}>
                Compact header lockup (24px–36px)
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="ds-card" aria-labelledby="logo-matrix-heading">
        <h2 id="logo-matrix-heading" className="ds-section-title">
          All Figma Logo Variants (Usage Matrix)
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          {VARIANTS.map((item) => (
            <div
              key={item.variation}
              style={{
                padding: '20px',
                borderRadius: '8px',
                border: item.allowed ? '1px solid var(--status-success)' : '1px dashed var(--annotation-doc)',
                background: item.allowed ? 'var(--neutral-inverse)' : 'var(--bg-alternate)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ minHeight: '60px', display: 'flex', alignItems: 'center' }}>
                <AceLogo variation={item.variation} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>
                    {item.allowed ? '✓' : '✕'} {item.variation}
                  </span>
                  <span className="ds-mono" style={{ fontSize: '12px', color: 'var(--text-weak)' }}>
                    {item.dimensions}
                  </span>
                </div>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--text-weak)' }}>{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
