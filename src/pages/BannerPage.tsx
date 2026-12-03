import React, { useState } from 'react';
import { BREAKPOINTS } from '../data/designTokens';
import { HeroBanner } from '../components/HeroBanner';

export const BannerPage: React.FC = () => {
  const [bannerType, setBannerType] = useState<'Main-Page' | 'Content-Page'>('Main-Page');
  const [viewportWidth, setViewportWidth] = useState<number>(1440);

  const bannerSize: 'Large' | 'Medium' | 'Small' =
    viewportWidth <= 480 ? 'Small' : viewportWidth <= 960 ? 'Medium' : 'Large';

  return (
    <div className="ds-page">
      <header className="ds-page-header">
        <div>
          <p className="ds-page-kicker">Components · Figma Node 1:42706 (Hero Banner 1:47778)</p>
          <h1 className="ds-page-title">Hero &amp; Content Banners</h1>
          <p className="ds-page-subtitle">
            Exact Figma <code>Hero-Banner</code> and <code>Banner-Content</code> (<code>#29728E</code> overlay card,{' '}
            <code>Main-Page</code> uppercase H1 + CTA vs. <code>Content-Page</code>) across all 5 breakpoints.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {(['Main-Page', 'Content-Page'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setBannerType(t)}
              aria-pressed={bannerType === t}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid var(--stroke-base-weak)',
                background: bannerType === t ? 'var(--ace-red-1000)' : 'var(--neutral-inverse)',
                color: bannerType === t ? '#ffffff' : 'var(--text-strong)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      <section className="ds-card" aria-labelledby="banner-tester-title">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
          <h2 id="banner-tester-title" className="ds-section-title" style={{ margin: 0 }}>
            Layout Tester ({viewportWidth}px → Size={bannerSize})
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {BREAKPOINTS.map((bp) => (
              <button
                key={bp.name}
                type="button"
                onClick={() => setViewportWidth(bp.width)}
                aria-pressed={viewportWidth === bp.width}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: '1px solid var(--stroke-base-weak)',
                  background: viewportWidth === bp.width ? 'var(--ace-blue-secondary)' : 'var(--neutral-inverse)',
                  color: viewportWidth === bp.width ? '#ffffff' : 'var(--text-strong)',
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
          <div style={{ width: `${viewportWidth}px`, maxWidth: '100%', marginInline: 'auto' }}>
            <HeroBanner type={bannerType} size={bannerSize} />
          </div>
        </div>
      </section>

      <section className="ds-card" aria-labelledby="banner-variants-matrix">
        <h2 id="banner-variants-matrix" className="ds-section-title">
          All Size Variants ({bannerType} · Large / Medium / Small)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {(['Large', 'Medium', 'Small'] as const).map((sz) => (
            <div key={sz}>
              <div className="ds-mono" style={{ marginBottom: '8px', color: 'var(--annotation-doc)', fontWeight: 600 }}>
                Type={bannerType}, Size={sz}
              </div>
              <HeroBanner type={bannerType} size={sz} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
