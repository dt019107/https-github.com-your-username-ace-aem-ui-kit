import React, { useState } from 'react';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { Button, type ButtonLayout, type ButtonSize, type ButtonStyle } from '../components/Button';

const BUTTON_STYLES: { style: ButtonStyle; label: string; darkBg?: boolean }[] = [
  { style: 'brand-primary', label: 'Brand - Primary' },
  { style: 'brand-secondary', label: 'Brand - Secondary' },
  { style: 'brand-subtle', label: 'Brand - Subtle' },
  { style: 'inverted', label: 'Inverted', darkBg: true },
  { style: 'inverted-subtle', label: 'Inverted - Subtle', darkBg: true },
  { style: 'neutral', label: 'Neutral' },
  { style: 'neutral-outlined', label: 'Neutral - Outlined' },
  { style: 'neutral-subtle', label: 'Neutral - Subtle' },
  { style: 'danger', label: 'Danger' },
  { style: 'danger-outlined', label: 'Danger - Outlined' },
  { style: 'danger-subtle', label: 'Danger - Subtle' },
];

export const ButtonsPage: React.FC = () => {
  const [size, setSize] = useState<ButtonSize>('medium');
  const [layout, setLayout] = useState<ButtonLayout>('default');
  const [iconLeft, setIconLeft] = useState(true);
  const [iconRight, setIconRight] = useState(true);

  const iconPx = size === 'small' ? 16 : 20;

  return (
    <div className="ds-page">
      <header className="ds-page-header">
        <div>
          <p className="ds-page-kicker">Components · Figma Node 1:24325 (Buttons 1:24407)</p>
          <h1 className="ds-page-title">Buttons — Full Variant Matrix</h1>
          <p className="ds-page-subtitle">
            All <strong>11 styles</strong>, <strong>2 sizes</strong> (Small 32px / Medium 40px),{' '}
            <strong>3 layouts</strong> (Default, Icon Only, Vertical), and <strong>5 states</strong> (Active,
            Hovered, Pressed, Focused, Disabled) from Figma.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          {(['small', 'medium'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              aria-pressed={size === s}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid var(--stroke-base-weak)',
                background: size === s ? 'var(--ace-red-1000)' : 'var(--neutral-inverse)',
                color: size === s ? '#ffffff' : 'var(--text-strong)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                textTransform: 'capitalize',
              }}
            >
              Size: {s}
            </button>
          ))}
          {(['default', 'icon-only', 'vertical'] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLayout(l)}
              aria-pressed={layout === l}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid var(--stroke-base-weak)',
                background: layout === l ? 'var(--ace-blue-secondary)' : 'var(--neutral-inverse)',
                color: layout === l ? '#ffffff' : 'var(--text-strong)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                textTransform: 'capitalize',
              }}
            >
              {l}
            </button>
          ))}
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', marginLeft: '6px' }}>
            <input type="checkbox" checked={iconLeft} onChange={(e) => setIconLeft(e.target.checked)} />
            iconLeft
          </label>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
            <input type="checkbox" checked={iconRight} onChange={(e) => setIconRight(e.target.checked)} />
            iconRight
          </label>
        </div>
      </header>

      <section className="ds-card" aria-labelledby="button-matrix-title">
        <h2 id="button-matrix-title" className="ds-section-title">
          11 Styles × 5 States ({size} · {layout})
        </h2>
        <div className="ds-table-wrap">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Style</th>
                <th>Active (Default)</th>
                <th>Hovered</th>
                <th>Pressed</th>
                <th>Focused</th>
                <th>Disabled</th>
              </tr>
            </thead>
            <tbody>
              {BUTTON_STYLES.map(({ style, label, darkBg }) => {
                const cellStyle: React.CSSProperties = darkBg
                  ? { backgroundColor: 'var(--ace-blue-members)', padding: '12px' }
                  : {};
                const isDanger = style.startsWith('danger');
                const leftEl = iconLeft ? (
                  isDanger ? (
                    <Trash2 size={iconPx} aria-hidden="true" />
                  ) : (
                    <Plus size={iconPx} aria-hidden="true" />
                  )
                ) : undefined;
                const rightEl = iconRight ? <ArrowRight size={iconPx} aria-hidden="true" /> : undefined;

                return (
                  <tr key={style}>
                    <td style={{ fontWeight: 600 }}>{label}</td>
                    {(['active', 'hovered', 'pressed', 'focused'] as const).map((state) => (
                      <td key={state} style={cellStyle}>
                        <Button
                          variant={style}
                          size={size}
                          layout={layout}
                          simulatedState={state}
                          leftIcon={leftEl}
                          rightIcon={rightEl}
                          aria-label={layout === 'icon-only' ? `${label} ${state}` : undefined}
                        >
                          Click here
                        </Button>
                      </td>
                    ))}
                    <td style={cellStyle}>
                      <Button
                        variant={style}
                        size={size}
                        layout={layout}
                        disabled
                        leftIcon={leftEl}
                        rightIcon={rightEl}
                        aria-label={layout === 'icon-only' ? `${label} disabled` : undefined}
                      >
                        Click here
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
