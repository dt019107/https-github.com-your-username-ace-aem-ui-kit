import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BREAKPOINTS } from '../data/designTokens';
import { BreadcrumbsBar, FooterNavigation, MainNavigationBar } from '../components/NavigationSuite';

export const NavigationPage: React.FC = () => {
  const [viewportWidth, setViewportWidth] = useState<number>(1440);
  const isCompact = viewportWidth <= 768;

  return (
    <div className="ds-page">
      <header className="ds-page-header">
        <div>
          <p className="ds-page-kicker">Components · Figma Node 1:29236</p>
          <h1 className="ds-page-title">Navigation Suite</h1>
          <p className="ds-page-subtitle">
            Corporate Red <code>Main-Navigation-Bar</code>, <code>Nav-Item</code> (Default, CTA-Big, CTA-Small ×
            all states), <code>Sub-Nav</code> mega-menu, <code>Breadcrumbs Bar</code>, and <code>Footer-Navigation</code>.
          </p>
        </div>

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
      </header>

      <section className="ds-card" aria-labelledby="top-nav-preview-title">
        <h2 id="top-nav-preview-title" className="ds-section-title">
          Main Navigation Bar ({viewportWidth}px — {isCompact ? 'Mobile/Tablet Drawer' : 'Desktop Mega-Menu'})
        </h2>
        <div style={{ overflowX: 'auto', padding: '16px', background: 'var(--bg-alternate)', borderRadius: '8px' }}>
          <div style={{ width: `${viewportWidth}px`, maxWidth: '100%', marginInline: 'auto' }}>
            <MainNavigationBar compact={isCompact} />
          </div>
        </div>
      </section>

      <section className="ds-card" aria-labelledby="nav-item-matrix-title">
        <h2 id="nav-item-matrix-title" className="ds-section-title">
          Nav-Item Component Variants (Node 1:29660)
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', background: 'var(--ace-red-1000)', padding: '20px', borderRadius: '8px' }}>
          <button type="button" className="ace-nav-item-btn">Default</button>
          <button type="button" className="ace-nav-item-btn is-hovered">Hovered / Active</button>
          <button type="button" className="ace-nav-item-btn is-pressed">Pressed</button>
          <button type="button" className="ace-nav-item-btn is-focused">Focused</button>
          <button type="button" className="ace-nav-cta ace-nav-cta--big">
            <span>CTA - Big (56px)</span>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
          <button type="button" className="ace-nav-cta ace-nav-cta--small">
            <span>CTA - Small (40px)</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="ds-card" aria-labelledby="breadcrumbs-preview-title">
        <h2 id="breadcrumbs-preview-title" className="ds-section-title">
          Breadcrumbs Bar &amp; Item States (Node 1:31267)
        </h2>
        <BreadcrumbsBar items={['Home', 'Plans', 'ACE Comfort', 'Benefits Overview']} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--stroke-base-weak)' }}>
          <a href="#bc-inactive" onClick={(e) => e.preventDefault()} className="ace-breadcrumb-link">state=inactive</a>
          <a href="#bc-hover" onClick={(e) => e.preventDefault()} className="ace-breadcrumb-link is-hovered">state=hover</a>
          <a href="#bc-focus" onClick={(e) => e.preventDefault()} className="ace-breadcrumb-link is-focused">state=focus</a>
          <a href="#bc-active" onClick={(e) => e.preventDefault()} className="ace-breadcrumb-link is-active">state=active</a>
        </div>
      </section>

      <section className="ds-card" aria-labelledby="sub-nav-link-title">
        <h2 id="sub-nav-link-title" className="ds-section-title">
          Sub-Nav-Link &amp; Sub-Nav-Link-Mobile States (Nodes 1:30139 &amp; 1:30126)
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          <div style={{ padding: '16px', borderRadius: '8px', border: '1px solid var(--stroke-base-weak)' }}>
            <div className="ds-mono" style={{ fontSize: '12px', color: 'var(--annotation-doc)', marginBottom: '10px' }}>
              Sub-Nav-Link (Desktop)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <a href="#sn-topic-def" onClick={(e) => e.preventDefault()} style={{ fontWeight: 700, color: 'var(--text-strong)', textDecoration: 'none' }}>Topic · Default</a>
              <a href="#sn-topic-hov" onClick={(e) => e.preventDefault()} style={{ fontWeight: 700, color: 'var(--ace-red-dark)', textDecoration: 'underline' }}>Topic · Hover</a>
              <a href="#sn-topic-foc" onClick={(e) => e.preventDefault()} style={{ fontWeight: 700, color: 'var(--text-strong)', outline: '2px solid var(--stroke-focus)', outlineOffset: '2px', borderRadius: '4px', width: 'fit-content', textDecoration: 'none' }}>Topic · Focused</a>
              <a href="#sn-sub-def" onClick={(e) => e.preventDefault()} style={{ fontWeight: 400, color: 'var(--text-weak)', textDecoration: 'none', paddingLeft: '12px' }}>Sub-Topic · Default</a>
              <a href="#sn-sub-hov" onClick={(e) => e.preventDefault()} style={{ fontWeight: 400, color: 'var(--ace-red-dark)', textDecoration: 'underline', paddingLeft: '12px' }}>Sub-Topic · Hover</a>
            </div>
          </div>

          <div style={{ padding: '16px', borderRadius: '8px', border: '1px solid var(--stroke-base-weak)' }}>
            <div className="ds-mono" style={{ fontSize: '12px', color: 'var(--annotation-doc)', marginBottom: '10px' }}>
              Sub-Nav-Link-Mobile (320px)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '14px 8px', borderBottom: '1px solid var(--stroke-base-weak)', fontWeight: 700 }}>Depth = Topic</div>
              <div style={{ padding: '14px 8px 14px 20px', borderBottom: '1px solid var(--stroke-base-weak)', fontWeight: 400 }}>Depth = Sub-Topic</div>
              <div style={{ padding: '14px 8px 14px 20px', fontWeight: 400, color: 'var(--ace-blue-secondary)' }}>Depth = Sub-Topic-Last</div>
            </div>
          </div>
        </div>
      </section>

      <section className="ds-card" aria-labelledby="footer-preview-title">
        <h2 id="footer-preview-title" className="ds-section-title">
          Footer Navigation (Node 1:33306)
        </h2>
        <div style={{ overflowX: 'auto', padding: '16px', background: 'var(--bg-alternate)', borderRadius: '8px' }}>
          <div style={{ width: `${viewportWidth}px`, maxWidth: '100%', marginInline: 'auto' }}>
            <FooterNavigation />
          </div>
        </div>
      </section>
    </div>
  );
};
