import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FIGMA_PAGES, type FigmaPageId } from './data/designTokens';
import { AceLogo } from './components/AceLogo';
import { CoverPage } from './pages/CoverPage';
import { SizesPage } from './pages/SizesPage';
import { ColorsPage } from './pages/ColorsPage';
import { TypographyPage } from './pages/TypographyPage';
import { LogoPage } from './pages/LogoPage';
import { PaddingPage } from './pages/PaddingPage';
import { ButtonsPage } from './pages/ButtonsPage';
import { NavigationPage } from './pages/NavigationPage';
import { BannerPage } from './pages/BannerPage';

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<FigmaPageId>('cover');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const handleSelectPage = (id: FigmaPageId) => {
    setActivePage(id);
    setMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'cover':
        return <CoverPage onNavigate={handleSelectPage} />;
      case 'sizes':
        return <SizesPage />;
      case 'colors':
        return <ColorsPage />;
      case 'typography':
        return <TypographyPage />;
      case 'logo':
        return <LogoPage />;
      case 'padding':
        return <PaddingPage />;
      case 'buttons':
        return <ButtonsPage />;
      case 'navigation':
        return <NavigationPage />;
      case 'banner':
        return <BannerPage />;
    }
  };

  const groups: ('Foundations' | 'Components')[] = ['Foundations', 'Components'];

  return (
    <div className="ds-shell">
      <aside className={`ds-sidebar ${mobileSidebarOpen ? 'is-open' : ''}`} aria-label="Design System Navigation">
        <div className="ds-brand">
          <AceLogo variation="Full - 24" height={24} />
          <span className="ds-brand-title">AEM UI Kit</span>
        </div>

        <nav aria-label="Figma Pages">
          {groups.map((group) => (
            <div key={group} style={{ marginBottom: '20px' }}>
              <div className="ds-nav-group-label">{group}</div>
              <ul className="ds-nav-list">
                {FIGMA_PAGES.filter((p) => p.group === group).map((page) => (
                  <li key={page.id}>
                    <button
                      type="button"
                      className="ds-nav-btn"
                      aria-current={activePage === page.id ? 'page' : undefined}
                      onClick={() => handleSelectPage(page.id)}
                    >
                      <span>{page.label}</span>
                      <span className="ds-nav-node-id">{page.nodeId}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      <div className="ds-main">
        <div className="ds-mobile-header">
          <div className="ds-brand" style={{ padding: 0 }}>
            <AceLogo variation="Full - 24" height={24} />
            <span className="ds-brand-title">AEM UI Kit</span>
          </div>
          <button
            type="button"
            aria-label={mobileSidebarOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileSidebarOpen}
            onClick={() => setMobileSidebarOpen((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              borderRadius: '6px',
              border: '1px solid var(--stroke-base-weak)',
              background: 'var(--neutral-inverse)',
              cursor: 'pointer',
            }}
          >
            {mobileSidebarOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>

        <main>{renderPage()}</main>
      </div>
    </div>
  );
};

export default App;
