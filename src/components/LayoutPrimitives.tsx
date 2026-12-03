import React from 'react';

interface ComponentBlockProps {
  children: React.ReactNode;
  paddingY?: 'none' | 'default';
  background?: 'base' | 'alternate' | 'banner';
  className?: string;
}

export const ComponentBlock: React.FC<ComponentBlockProps> = ({
  children,
  paddingY = 'default',
  background = 'base',
  className,
}) => {
  const bgMap = {
    base: 'var(--bg-base)',
    alternate: 'var(--bg-alternate)',
    banner: 'var(--ace-banner-teal)',
  };

  return (
    <section
      className={className}
      style={{
        width: '100%',
        backgroundColor: bgMap[background],
        paddingBlock: paddingY === 'default' ? 'var(--block-padding-y-default)' : '0px',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--block-max-width)',
          marginInline: 'auto',
          paddingInline: 'clamp(16px, 4vw, 128px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--block-gap-default)',
        }}
      >
        {children}
      </div>
    </section>
  );
};

export const SectionSeparator: React.FC<{ spacing?: 16 | 24 | 32 | 120 }> = ({ spacing = 24 }) => (
  <div
    aria-hidden="true"
    style={{
      height: `${spacing}px`,
      width: '100%',
      display: 'flex',
      alignItems: 'center',
    }}
  >
    <div style={{ height: '1px', width: '100%', backgroundColor: 'var(--stroke-base-weak)' }} />
  </div>
);
