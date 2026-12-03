import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, Menu, Search, User, X } from 'lucide-react';
import { AceLogo } from './AceLogo';
import { Button } from './Button';
import './NavigationSuite.css';

const TOP_NAV_ITEMS = ['Plans', 'Services', 'Travel', 'Guides', 'About ACE'] as const;

const SEARCH_SUGGESTIONS = [
  'ACE Comfort Plan',
  '24/7 Roadside Assistance',
  'Plan Comparison',
  'ACE Camper Add-on',
  'Switch Membership',
];

interface MainNavigationBarProps {
  compact?: boolean;
}

export const MainNavigationBar: React.FC<MainNavigationBarProps> = ({ compact = false }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setSearchFocused(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredSuggestions = SEARCH_SUGGESTIONS.filter((s) =>
    s.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <header className="ace-nav-wrapper">
      <div className="ace-top-utility">
        <div className="ace-top-brand">
          <AceLogo variation="Full - 24" height={compact ? 26 : 36} />
          {!compact && (
            <span className="ace-top-claim">
              Europe&apos;s mobility companion. Far more than roadside assistance.
            </span>
          )}
        </div>

        <div className="ace-top-actions">
          {!compact && (
            <div className="ace-search-box">
              <label htmlFor="ace-nav-search" style={{ position: 'absolute', left: '-9999px' }}>
                Search
              </label>
              <input
                id="ace-nav-search"
                type="search"
                className="ace-search-input"
                placeholder="Search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 150)}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-expanded={searchFocused}
                aria-controls="ace-search-results"
              />
              <button type="button" className="ace-search-icon-btn" aria-label="Submit search">
                <Search size={18} aria-hidden="true" />
              </button>

              {searchFocused && (
                <div id="ace-search-results" role="listbox" className="ace-search-dropdown">
                  {filteredSuggestions.length > 0 ? (
                    filteredSuggestions.map((item) => (
                      <button
                        key={item}
                        type="button"
                        role="option"
                        aria-selected={false}
                        className="ace-search-dropdown-item"
                        onMouseDown={() => {
                          setSearchQuery(item);
                          setSearchFocused(false);
                        }}
                      >
                        <span>{item}</span>
                        <ChevronRight size={14} aria-hidden="true" />
                      </button>
                    ))
                  ) : (
                    <div style={{ padding: '10px 14px', fontSize: '13px', color: 'var(--text-weak)' }}>
                      No results for &ldquo;{searchQuery}&rdquo;
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <button type="button" className="ace-account-pill">
            <User size={18} aria-hidden="true" />
            {!compact && <span>Alex Morgan</span>}
          </button>

          {compact && (
            <Button
              variant="neutral-outlined"
              size="small"
              layout="icon-only"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            </Button>
          )}
        </div>
      </div>

      {!compact && (
        <nav aria-label="Main navigation" className="ace-main-nav">
          <ul className="ace-nav-items">
            {TOP_NAV_ITEMS.map((item) => {
              const isExpanded = openMenu === item;
              return (
                <li key={item}>
                  <button
                    type="button"
                    className="ace-nav-item-btn"
                    aria-expanded={isExpanded}
                    onClick={() => setOpenMenu(isExpanded ? null : item)}
                  >
                    <span>{item}</span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      style={{
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform var(--transition-fast)',
                      }}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <button type="button" className="ace-nav-cta ace-nav-cta--big">
            <span>Become a member</span>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </nav>
      )}

      {/* Desktop Mega-Menu */}
      {!compact && openMenu && (
        <div className="ace-megamenu" role="region" aria-label={`${openMenu} submenu`}>
          <div className="ace-megamenu-grid">
            <div>
              <h3 className="ace-megamenu-heading">ACE Plans</h3>
              <ul className="ace-megamenu-list">
                <li>
                  <a href="#ace-classic" className="ace-megamenu-link" onClick={(e) => e.preventDefault()}>
                    <span className="ace-megamenu-link-title">
                      ACE Classic <span className="ace-price-badge">from €54</span>
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--text-weak)' }}>Essential coverage at a fair price</span>
                  </a>
                </li>
                <li>
                  <a href="#ace-comfort" className="ace-megamenu-link" onClick={(e) => e.preventDefault()}>
                    <span className="ace-megamenu-link-title">
                      ACE Comfort <span className="ace-price-badge">from €74</span>
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--text-weak)' }}>
                      Includes rental car and workshop choice
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#ace-comfort-plus" className="ace-megamenu-link" onClick={(e) => e.preventDefault()}>
                    <span className="ace-megamenu-link-title">
                      ACE Comfort+ <span className="ace-price-badge">from €104</span>
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--text-weak)' }}>Maximum protection &amp; extras</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="ace-megamenu-heading">Compare &amp; Switch</h3>
              <ul className="ace-megamenu-list">
                <li>
                  <a href="#plan-comparison" className="ace-megamenu-link" onClick={(e) => e.preventDefault()}>
                    <span className="ace-megamenu-link-title">Plan Comparison</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-weak)' }}>Side-by-side benefit comparison</span>
                  </a>
                </li>
                <li>
                  <a href="#plan-upgrade" className="ace-megamenu-link" onClick={(e) => e.preventDefault()}>
                    <span className="ace-megamenu-link-title">Switch ACE Plan</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-weak)' }}>Upgrade or optimize coverage</span>
                  </a>
                </li>
                <li>
                  <a href="#refer-a-friend" className="ace-megamenu-link" onClick={(e) => e.preventDefault()}>
                    <span className="ace-megamenu-link-title">Member Referral</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-weak)' }}>Refer friends and earn rewards</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="ace-megamenu-heading">Add-on Services</h3>
              <ul className="ace-megamenu-list">
                <li>
                  <a href="#camper" className="ace-megamenu-link" onClick={(e) => e.preventDefault()}>
                    <span className="ace-megamenu-link-title">ACE Camper</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-weak)' }}>
                      Extra protection for motorhomes
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#all-plans" className="ace-megamenu-link" onClick={(e) => e.preventDefault()}>
                    <span className="ace-megamenu-link-title">All Plans Overview</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-weak)' }}>
                      From basic coverage to full protection
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {compact && mobileMenuOpen && (
        <nav aria-label="Mobile Navigation" className="ace-megamenu" style={{ padding: '16px' }}>
          <ul className="ace-megamenu-list">
            {TOP_NAV_ITEMS.map((item) => (
              <li key={item} style={{ borderBottom: '1px solid var(--stroke-base-weak)', paddingBottom: '8px' }}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => e.preventDefault()}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 4px',
                    color: 'var(--text-strong)',
                    textDecoration: 'none',
                    fontWeight: 700,
                  }}
                >
                  <span>{item}</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: '16px' }}>
            <button type="button" className="ace-nav-cta ace-nav-cta--small" style={{ width: '100%', justifyContent: 'center' }}>
              <span>Become a member</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};

export const BreadcrumbsBar: React.FC<{ items: string[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb">
    <ol className="ace-breadcrumbs">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item}>
            <li>
              <a
                href={`#${item.toLowerCase()}`}
                className="ace-breadcrumb-link"
                aria-current={isLast ? 'page' : undefined}
                onClick={(e) => e.preventDefault()}
              >
                {item}
              </a>
            </li>
            {!isLast && (
              <li aria-hidden="true" style={{ color: 'var(--text-disabled)', display: 'inline-flex' }}>
                <ChevronRight size={14} />
              </li>
            )}
          </React.Fragment>
        );
      })}
    </ol>
  </nav>
);

export const FooterNavigation: React.FC = () => (
  <footer className="ace-footer">
    <div className="ace-footer-grid">
      <div>
        <h3 className="ace-footer-title">ACE Auto Club Europe</h3>
        <ul className="ace-footer-links">
          {['Terms of Service', 'Plan Comparison', 'ACE Add-on Modules', 'ACE Magazine', 'ACE Podcasts'].map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="ace-footer-link" onClick={(e) => e.preventDefault()}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="ace-footer-title">Legal</h3>
        <ul className="ace-footer-links">
          {['Imprint', 'Privacy Policy', 'Privacy Settings'].map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="ace-footer-link" onClick={(e) => e.preventDefault()}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="ace-footer-title">ACE Links</h3>
        <ul className="ace-footer-links">
          {['Mobility Policy', 'Press', 'Safe Roads', 'Partner Portal', 'Careers', 'Contact'].map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="ace-footer-link" onClick={(e) => e.preventDefault()}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="ace-footer-title">Social Media &amp; App</h3>
        <ul className="ace-footer-links">
          {['ACE App (iOS & Android)', 'Facebook', 'Instagram', 'YouTube', 'LinkedIn'].map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="ace-footer-link" onClick={(e) => e.preventDefault()}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="ace-footer-bottom">
      <AceLogo variation="Full - 24" height={24} />
      <span>© ACE Auto Club Europe — AEM UI Kit</span>
    </div>
  </footer>
);
