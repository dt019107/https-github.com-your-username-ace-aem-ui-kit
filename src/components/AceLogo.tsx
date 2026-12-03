import React from 'react';

export type AceLogoVariation =
  | 'Full - 24'
  | 'Full - Primitive'
  | 'Full - One Color'
  | 'Medium'
  | 'Medium - One Color'
  | 'Small'
  | 'Minimal'
  | 'Minimal - BW';

interface AceLogoProps {
  variation?: AceLogoVariation;
  className?: string;
  height?: number;
}

const LOGO_MAP: Record<AceLogoVariation, { src: string; width: number; height: number; allowed: boolean }> = {
  'Full - 24': { src: './assets/logo/1436c.svg', width: 97.944, height: 24, allowed: true },
  'Full - Primitive': { src: './assets/logo/efce7.svg', width: 207.53, height: 50.943, allowed: true },
  'Full - One Color': { src: './assets/logo/60748.svg', width: 208, height: 51, allowed: false },
  Medium: { src: './assets/logo/e4e21.svg', width: 115.03, height: 50.943, allowed: false },
  'Medium - One Color': { src: './assets/logo/7fcd8.svg', width: 114, height: 51, allowed: false },
  Small: { src: './assets/logo/1a990.svg', width: 99.248, height: 40.706, allowed: false },
  Minimal: { src: './assets/logo/6deaa.svg', width: 87.163, height: 33.15, allowed: false },
  'Minimal - BW': { src: './assets/logo/c9cb4.svg', width: 87.163, height: 33.15, allowed: false },
};

/**
 * Official ACE Auto Club Europa logo component.
 * Per Figma AEM Logo spec (1:9122), only Full variants should be used in production UI.
 */
export const AceLogo: React.FC<AceLogoProps> = ({ variation = 'Full - 24', className, height }) => {
  const spec = LOGO_MAP[variation];
  const targetHeight = height ?? spec.height;
  const targetWidth = (spec.width / spec.height) * targetHeight;

  return (
    <img
      src={spec.src}
      alt="ACE Auto Club Europa"
      width={Math.round(targetWidth)}
      height={Math.round(targetHeight)}
      className={className}
      style={{
        width: `${targetWidth}px`,
        height: `${targetHeight}px`,
        flexShrink: 0,
      }}
    />
  );
};
