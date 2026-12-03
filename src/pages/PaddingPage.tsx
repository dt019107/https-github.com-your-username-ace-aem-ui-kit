import React, { useState } from 'react';
import { BREAKPOINTS } from '../data/designTokens';
import { ComponentBlock, SectionSeparator } from '../components/LayoutPrimitives';

const PADDING_SPECS = [
  { name: 'Padding_buttom (Tight)', px: 16, token: 'Size Scale/Sizes/[16]', usage: 'Inline component-to-note gap' },
  { name: 'Padding_buttom (Default)', px: 24, token: 'Size Scale/Sizes/[24]', usage: 'Standard section separator' },
  { name: 'Padding_buttom (Medium)', px: 32, token: 'Size Scale/Sizes/[32]', usage: 'Component-Block Top/Bottom padding' },
  { name: 'Padding_buttom (Section)', px: 120, token: 'Size Scale/Sizes/[120]', usage: 'Major editorial section rhythm (Desktop)' },
];

export const PaddingPage: React.FC = () => {
  const [selectedWidth, setSelectedWidth] = useState<number>(1440);

  return (
    <div className="ds-page">
      <header className="ds-page-header">
        <div>
          <p className="ds-page-kicker">Foundations · Figma Node 1:9722 (Frame 1:14903)</p>
          <h1 className="ds-page-title">Padding &amp; Layout Rhythm</h1>
          <p className="ds-page-subtitle">
            Responsive container margins, <code>Component-Block</code> vertical padding (32px), default block gap
            (20px), and 1920px max-width constraints across all 5 AEM breakpoints.
          </p>
        </div>
      </header>

      <section className="ds-card" aria-labelledby="padding-tokens-title">
        <h2 id="padding-tokens-title" className="ds-section-title">
          Vertical Rhythm Tokens
        </h2>
        <div className="ds-table-wrap">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Spec Name</th>
                <th>Height</th>
                <th>Token</th>
                <th>Visual Spacer</th>
                <th>Usage</th>
              </tr>
            </thead>
            <tbody>
              {PADDING_SPECS.map((spec) => (
                <tr key={spec.name}>
                  <td style={{ fontWeight: 600 }}>{spec.name}</td>
                  <td className="ds-mono">{spec.px}px</td>
                  <td className="ds-mono">{spec.token}</td>
                  <td>
                    <div
                      style={{
                        width: '120px',
                        height: `${Math.min(spec.px, 48)}px`,
                        background: 'rgba(255, 46, 175, 0.16)',
                        border: '1px dashed var(--annotation-magenta)',
                        borderRadius: '4px',
                      }}
                    />
                  </td>
                  <td style={{ color: 'var(--text-weak)' }}>{spec.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="ds-card" aria-labelledby="layout-tester-title">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
          <h2 id="layout-tester-title" className="ds-section-title" style={{ margin: 0 }}>
            Responsive Breakpoint &amp; Block Preview
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {BREAKPOINTS.map((bp) => (
              <button
                key={bp.name}
                type="button"
                onClick={() => setSelectedWidth(bp.width)}
                aria-pressed={selectedWidth === bp.width}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: '1px solid var(--stroke-base-weak)',
                  background: selectedWidth === bp.width ? 'var(--ace-red-1000)' : 'var(--neutral-inverse)',
                  color: selectedWidth === bp.width ? '#ffffff' : 'var(--text-strong)',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {bp.name} ({bp.width}px)
              </button>
            ))}
          </div>
        </div>

        <div style={{ overflowX: 'auto', padding: '16px', background: 'var(--bg-alternate)', borderRadius: '8px' }}>
          <div
            style={{
              width: `${selectedWidth}px`,
              maxWidth: '100%',
              marginInline: 'auto',
              background: '#ffffff',
              border: '1px solid var(--stroke-base-weak)',
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <ComponentBlock background="banner" paddingY="default">
              <div style={{ color: '#fafafa', fontWeight: 500, fontSize: '20px' }}>
                Hero-Banner Slot ({selectedWidth}px)
              </div>
              <div style={{ color: 'rgba(250,250,250,0.8)', fontSize: '14px' }}>
                Component-Block · Top/Bottom Padding: 32px · Gap: 20px
              </div>
            </ComponentBlock>
            <SectionSeparator spacing={24} />
            <ComponentBlock background="base" paddingY="default">
              <div style={{ fontWeight: 600, fontSize: '16px' }}>Layout-Component-Block</div>
              <div style={{ fontSize: '14px', color: 'var(--text-weak)' }}>
                Wide margin up to 128px on 1920px; scales smoothly down to 16px on 320px Small viewports.
              </div>
            </ComponentBlock>
            <ComponentBlock background="alternate" paddingY="default">
              <div style={{ fontWeight: 600, fontSize: '15px' }}>Pre-Footer Band</div>
            </ComponentBlock>
          </div>
        </div>
      </section>
    </div>
  );
};
