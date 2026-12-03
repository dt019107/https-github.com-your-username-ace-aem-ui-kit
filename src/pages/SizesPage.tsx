import React from 'react';
import { DEPRECATED_SPACING_SCALE, ICON_SIZES, SIZE_SCALE } from '../data/designTokens';

export const SizesPage: React.FC = () => {
  return (
    <div className="ds-page">
      <header className="ds-page-header">
        <div>
          <p className="ds-page-kicker">Foundations · Figma Node 1:168 (Sizes 1:911)</p>
          <h1 className="ds-page-title">Sizes</h1>
          <p className="ds-page-subtitle">
            Exact Figma specification tables: Base Values (<code>Ref</code>, <code>alt-name</code>, <code>Rem</code>,{' '}
            <code>14px</code>, <code>16px</code>, <code>18px</code>), Icon Sizes (<code>S</code>–<code>XXL</code>),
            Spacing reference, and Page / Container / Component Group Paddings &amp; Gaps.
          </p>
        </div>
      </header>

      {/* Column 1: Base Values Table (1:975 / 1:985) */}
      <section className="ds-card" aria-labelledby="size-scale-title">
        <h2 id="size-scale-title" className="ds-section-title">
          Base Values (Node 1:985)
        </h2>
        <div className="ds-table-wrap">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Ref</th>
                <th>alt-name</th>
                <th>Rem</th>
                <th>14px</th>
                <th>16px</th>
                <th>18px</th>
                <th>Visual Preview (16px)</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_SCALE.map((item) => (
                <tr key={item.ref}>
                  <td className="ds-mono" style={{ fontWeight: 600 }}>
                    {item.ref}
                  </td>
                  <td className="ds-mono">{item.altName}</td>
                  <td className="ds-mono">{item.rem}</td>
                  <td className="ds-mono">{item.pxAt14}</td>
                  <td className="ds-mono">{item.pxAt16}</td>
                  <td className="ds-mono">{item.pxAt18}</td>
                  <td style={{ minWidth: '180px' }}>
                    <div
                      style={{
                        height: '10px',
                        width: `${Math.min(item.pxAt16, 240)}px`,
                        minWidth: item.pxAt16 > 0 ? '2px' : '0px',
                        background: 'var(--ace-red-1000)',
                        borderRadius: '3px',
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Column 2: Icon Sizes (1:1147) */}
      <section className="ds-card" aria-labelledby="icon-scale-title">
        <h2 id="icon-scale-title" className="ds-section-title">
          Icon Sizes (Node 1:1147)
        </h2>
        <div className="ds-table-wrap">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Base value</th>
                <th>Computed</th>
                <th>Preview</th>
              </tr>
            </thead>
            <tbody>
              {ICON_SIZES.map((icon) => (
                <tr key={icon.name}>
                  <td style={{ fontWeight: 600 }}>{icon.name}</td>
                  <td className="ds-mono">{icon.baseValue}</td>
                  <td className="ds-mono">{icon.px}px</td>
                  <td>
                    <div
                      style={{
                        width: `${icon.px}px`,
                        height: `${icon.px}px`,
                        borderRadius: '4px',
                        background: 'var(--ace-blue-main)',
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Column 3: Spacing (Deprecated, 1:1175) */}
      <section className="ds-card" aria-labelledby="spacing-deprecated-title">
        <h2 id="spacing-deprecated-title" className="ds-section-title">
          Spacing — Deprecated Reference (Node 1:1175)
        </h2>
        <p style={{ margin: '0 0 16px', fontSize: '14px', color: 'var(--text-weak)' }}>
          We are no longer maintaining this reference table. We&apos;ve moved on to use the base values directly.
        </p>
        <div className="ds-table-wrap">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Base value</th>
              </tr>
            </thead>
            <tbody>
              {DEPRECATED_SPACING_SCALE.map((row) => (
                <tr key={row.name}>
                  <td style={{ fontWeight: 600 }}>{row.name}</td>
                  <td className="ds-mono">{row.baseValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Column 4: Page, Container & Component Groups — Paddings and Gaps (1:1226) */}
      <section className="ds-card" aria-labelledby="paddings-gaps-title">
        <h2 id="paddings-gaps-title" className="ds-section-title">
          Page, Container &amp; Component Groups — Paddings and Gaps (Node 1:1226)
        </h2>
        <div className="ds-table-wrap">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Scope</th>
                <th>Property</th>
                <th>Variant</th>
                <th>Breakpoints / Values (Small → Wide)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600 }}>Page · Content (1:1229)</td>
                <td>Top-Bottom Padding / Vertical Gap</td>
                <td>None</td>
                <td className="ds-mono">none / none / none / none</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Container · Section (1:1259)</td>
                <td>Top-Bottom Padding</td>
                <td>None / Default</td>
                <td className="ds-mono">none | standard [40] across all breakpoints</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Container · Section (1:1259)</td>
                <td>Vertical Gap</td>
                <td>None</td>
                <td className="ds-mono">none / none / none / none</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Component-Block (1:1295)</td>
                <td>Margin</td>
                <td>Narrow</td>
                <td className="ds-mono">snug [24] · expansive [128] · big [160] · vast [256]</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Component-Block (1:1295)</td>
                <td>Margin</td>
                <td>Wide (Default)</td>
                <td className="ds-mono">snug [24] · loose [48] · spaced [96] · expansive [128]</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Component-Block (1:1295)</td>
                <td>Margin</td>
                <td>Full-width</td>
                <td className="ds-mono">none / none / none / none</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Component-Block (1:1295)</td>
                <td>Top-Bottom Padding</td>
                <td>Default</td>
                <td className="ds-mono">compact [32] across all breakpoints</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Component-Block (1:1295)</td>
                <td>Vertical Gap</td>
                <td>Default</td>
                <td className="ds-mono">noticeable [20] across all breakpoints</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Component-Block (1:1295)</td>
                <td>Width</td>
                <td>Max-width</td>
                <td className="ds-mono">1920px</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
