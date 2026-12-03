import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './Button';

export interface HeroBannerProps {
  type?: 'Main-Page' | 'Content-Page';
  size?: 'Large' | 'Medium' | 'Small';
  headline?: string;
  body?: string;
  ctaLabel?: string;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  type = 'Main-Page',
  size = 'Large',
  headline = 'Travel safely. Arrive home safely.',
  body = 'Comprehensive roadside assistance, rental car coverage, and personal support across Europe — available 24/7.',
  ctaLabel = 'Learn more',
}) => {
  const isMain = type === 'Main-Page';
  const isSmall = size === 'Small';
  const imageSrc = isMain ? './assets/banner/hero-main.png' : './assets/banner/hero-content.png';
  const imageMinHeight = isMain
    ? size === 'Large'
      ? '420px'
      : size === 'Medium'
        ? '340px'
        : '220px'
    : size === 'Large'
      ? '340px'
      : size === 'Medium'
        ? '280px'
        : '200px';

  return (
    <section
      aria-label={headline}
      style={{
        position: 'relative',
        borderRadius: '8px',
        overflow: 'hidden',
        backgroundColor: 'var(--ace-blue-main)',
        minHeight: isSmall ? 'auto' : imageMinHeight,
        display: 'flex',
        flexDirection: isSmall ? 'column' : 'row',
        alignItems: isSmall ? 'stretch' : 'flex-end',
      }}
    >
      {/* Background / Top Hero Photo */}
      <div
        style={{
          position: isSmall ? 'relative' : 'absolute',
          inset: isSmall ? undefined : 0,
          height: isSmall ? imageMinHeight : '100%',
          width: '100%',
        }}
      >
        <img
          src={imageSrc}
          alt="ACE Hero Banner"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>

      {/* Overlapping Banner-Content Card (#29728E ACE_Light_blue) */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          backgroundColor: 'var(--ace-blue-main)',
          color: 'var(--text-inverse-strong)',
          padding: isSmall ? '24px 20px 32px' : '24px 28px 32px 48px',
          width: isSmall ? '100%' : 'min(760px, 68%)',
          borderTopRightRadius: isSmall ? '0px' : '8px',
          borderBottomRightRadius: isSmall ? '0px' : '8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h2
            style={{
              margin: 0,
              fontSize: isSmall ? '27.65px' : size === 'Medium' ? '33.18px' : '39.81px',
              lineHeight: 1.2,
              fontWeight: 500,
              color: '#fafafa',
              textTransform: isMain ? 'uppercase' : 'none',
            }}
          >
            {headline}
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: '16px',
              lineHeight: '22.4px',
              fontWeight: 300,
              color: '#fafafa',
            }}
          >
            {body}
          </p>
        </div>

        {isMain && ctaLabel && (
          <div>
            <Button
              variant="brand-primary"
              size="medium"
              rightIcon={<ArrowRight size={20} aria-hidden="true" />}
            >
              {ctaLabel}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
