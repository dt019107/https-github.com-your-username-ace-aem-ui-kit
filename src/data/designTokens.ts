export type FigmaPageId =
  | 'cover'
  | 'sizes'
  | 'colors'
  | 'typography'
  | 'logo'
  | 'padding'
  | 'buttons'
  | 'navigation'
  | 'banner';

export interface FigmaPageMeta {
  id: FigmaPageId;
  label: string;
  figmaPageName: string;
  nodeId: string;
  group: 'Foundations' | 'Components';
}

export const FIGMA_PAGES: FigmaPageMeta[] = [
  { id: 'cover', label: 'Cover', figmaPageName: 'cover', nodeId: '0:1', group: 'Foundations' },
  { id: 'sizes', label: 'Sizes & Icons', figmaPageName: 'Sizes', nodeId: '1:168', group: 'Foundations' },
  { id: 'colors', label: 'Colors', figmaPageName: 'colors', nodeId: '1:2544', group: 'Foundations' },
  { id: 'typography', label: 'Typography', figmaPageName: 'typography', nodeId: '1:5761', group: 'Foundations' },
  { id: 'logo', label: 'AEM Logo', figmaPageName: 'AEM Logo', nodeId: '1:9076', group: 'Foundations' },
  { id: 'padding', label: 'Padding & Layout', figmaPageName: 'Padding', nodeId: '1:9722', group: 'Foundations' },
  { id: 'buttons', label: 'Buttons', figmaPageName: 'Buttons', nodeId: '1:24325', group: 'Components' },
  { id: 'navigation', label: 'Navigation', figmaPageName: 'Navigation', nodeId: '1:29236', group: 'Components' },
  { id: 'banner', label: 'Banner', figmaPageName: 'Banner', nodeId: '1:42706', group: 'Components' },
];

export interface SizeToken {
  ref: string;
  altName: string;
  rem: number;
  pxAt14: number;
  pxAt16: number;
  pxAt18: number;
}

export const SIZE_SCALE: SizeToken[] = [
  { ref: '[0]', altName: 'none', rem: 0, pxAt14: 0, pxAt16: 0, pxAt18: 0 },
  { ref: '[2]', altName: '—', rem: 0.125, pxAt14: 1.75, pxAt16: 2, pxAt18: 2.25 },
  { ref: '[4]', altName: 'tight', rem: 0.25, pxAt14: 3.5, pxAt16: 4, pxAt18: 4.5 },
  { ref: '[8]', altName: 'near', rem: 0.5, pxAt14: 7, pxAt16: 8, pxAt18: 9 },
  { ref: '[12]', altName: '—', rem: 0.75, pxAt14: 10.5, pxAt16: 12, pxAt18: 13.5 },
  { ref: '[16]', altName: 'close', rem: 1, pxAt14: 14, pxAt16: 16, pxAt18: 18 },
  { ref: '[20]', altName: 'noticeable', rem: 1.25, pxAt14: 17.5, pxAt16: 20, pxAt18: 22.5 },
  { ref: '[24]', altName: 'snug', rem: 1.5, pxAt14: 21, pxAt16: 24, pxAt18: 27 },
  { ref: '[32]', altName: 'compact', rem: 2, pxAt14: 28, pxAt16: 32, pxAt18: 36 },
  { ref: '[40]', altName: 'standard', rem: 2.5, pxAt14: 35, pxAt16: 40, pxAt18: 45 },
  { ref: '[48]', altName: 'loose', rem: 3, pxAt14: 42, pxAt16: 48, pxAt18: 54 },
  { ref: '[56]', altName: '—', rem: 3.5, pxAt14: 49, pxAt16: 56, pxAt18: 63 },
  { ref: '[64]', altName: '—', rem: 4, pxAt14: 56, pxAt16: 64, pxAt18: 72 },
  { ref: '[72]', altName: '—', rem: 4.5, pxAt14: 63, pxAt16: 72, pxAt18: 81 },
  { ref: '[80]', altName: 'comfortable', rem: 5, pxAt14: 70, pxAt16: 80, pxAt18: 90 },
  { ref: '[96]', altName: 'spaced', rem: 6, pxAt14: 84, pxAt16: 96, pxAt18: 108 },
  { ref: '[128]', altName: 'expansive', rem: 8, pxAt14: 112, pxAt16: 128, pxAt18: 144 },
  { ref: '[160]', altName: 'big', rem: 10, pxAt14: 140, pxAt16: 160, pxAt18: 180 },
  { ref: '[208]', altName: '—', rem: 13, pxAt14: 182, pxAt16: 208, pxAt18: 234 },
  { ref: '[256]', altName: 'vast', rem: 16, pxAt14: 224, pxAt16: 256, pxAt18: 288 },
  { ref: '[320]', altName: '—', rem: 20, pxAt14: 280, pxAt16: 320, pxAt18: 360 },
];

export const ICON_SIZES = [
  { name: 'S', token: 'Size Scale/Icon-Size/S', baseValue: '[16]', px: 16 },
  { name: 'M', token: 'Size Scale/Icon-Size/M', baseValue: '[20]', px: 20 },
  { name: 'L', token: 'Size Scale/Icon-Size/L', baseValue: '[24]', px: 24 },
  { name: 'XL', token: 'Size Scale/Icon-Size/XL', baseValue: '[32]', px: 32 },
  { name: 'XXL', token: 'Size Scale/Icon-Size/XXL', baseValue: '[54]', px: 54 },
];

export const DEPRECATED_SPACING_SCALE = [
  { name: 'None', baseValue: '[0]' },
  { name: 'Tight', baseValue: '[4]' },
  { name: 'Near', baseValue: '[8]' },
  { name: 'Close', baseValue: '[16]' },
  { name: 'Snug', baseValue: '[24]' },
  { name: 'Compact', baseValue: '[32]' },
  { name: 'Standard', baseValue: '[40]' },
  { name: 'Loose', baseValue: '[48]' },
  { name: 'Comfortable', baseValue: '[80]' },
  { name: 'Spaced', baseValue: '[96]' },
  { name: 'Expansive', baseValue: '[128]' },
  { name: 'Big', baseValue: '[160]' },
  { name: 'Vast', baseValue: '[256]' },
];

export interface ColorSwatch {
  name: string;
  token: string;
  hex: string;
  group: 'Primary' | 'Secondary' | 'Special & Status' | 'Neutrals & Surfaces' | 'Documentation';
  notes: string;
}

export const COLOR_SWATCHES: ColorSwatch[] = [
  { name: 'Corporate Red', token: 'ACE/Red/1000', hex: '#E00019', group: 'Primary', notes: 'Primary brand CTA, links, active brand accents' },
  { name: 'Corporate Red Dark', token: 'ACE/Red/Dark', hex: '#AB0013', group: 'Primary', notes: 'Primary hover/pressed state' },
  { name: 'Main Blue', token: 'ACE_Light_blue', hex: '#29728E', group: 'Primary', notes: 'Primary editorial accent & link highlight' },
  { name: 'Members Blue', token: 'ACE/Members-Blue', hex: '#00364D', group: 'Primary', notes: 'Member portal & deep navigation headers' },
  { name: 'Secondary Blue', token: 'Fill/Brand/Secondary - Strong', hex: '#005578', group: 'Primary', notes: 'Secondary buttons, info text, secondary links' },
  { name: 'Bright Blue (Focus)', token: 'Stroke/Base/Secondary - Focus', hex: '#006994', group: 'Primary', notes: 'Keyboard focus rings & secondary hover' },

  { name: 'ACE Yellow', token: 'ACE/Yellow', hex: '#FFED00', group: 'Secondary', notes: 'Brand logo & high-visibility accents' },
  { name: 'Turquoise Dark', token: 'ACE/Turquoise-Dark', hex: '#004A52', group: 'Secondary', notes: 'Secondary surface accent' },
  { name: 'Banner Teal', token: 'Background/Banner', hex: '#007A89', group: 'Secondary', notes: 'Hero & content banner background' },
  { name: 'Dark Green', token: 'ACE/Dark-Green', hex: '#67836D', group: 'Secondary', notes: 'Muted natural accent' },
  { name: 'Light Metallic', token: 'ACE/Light-Metallic', hex: '#576B74', group: 'Secondary', notes: 'Technical / neutral UI accent' },

  { name: 'Error Red', token: 'ACE/Error-Red', hex: '#FF5F67', group: 'Special & Status', notes: 'Palette special error highlight' },
  { name: 'Hover Red', token: 'ACE/Red/Dark', hex: '#AB0013', group: 'Special & Status', notes: 'Hover state for Corporate Red' },
  { name: 'Hover Members Blue', token: 'ACE/Members-Blue-Hover', hex: '#002433', group: 'Special & Status', notes: 'Hover state for Members Blue (#00364D)' },
  { name: 'Status Error', token: 'Fill/Status/Error - Strong', hex: '#D9652B', group: 'Special & Status', notes: 'Error buttons, validation text & borders' },
  { name: 'Status Warning', token: 'Text/Warning', hex: '#E8B931', group: 'Special & Status', notes: 'Warning indicators' },
  { name: 'Status Success', token: 'Text/Success', hex: '#158A1C', group: 'Special & Status', notes: 'Success messages' },
  { name: 'Active Green', token: 'ACE/Active-Green', hex: '#00A707', group: 'Special & Status', notes: 'Active/online state indicator' },

  { name: 'Dark Grey (Text Strong)', token: 'Text/Strong', hex: '#333333', group: 'Neutrals & Surfaces', notes: 'Primary body copy & dark UI fills' },
  { name: 'Dark Grey Border', token: 'ACE/Dark-Grey', hex: '#D7DBDF', group: 'Neutrals & Surfaces', notes: 'Dividers & subtle borders' },
  { name: 'Grey', token: 'ACE/Grey', hex: '#EBEBEB', group: 'Neutrals & Surfaces', notes: 'Muted surfaces & separators' },
  { name: 'Alternate Surface', token: 'Background/Alternate', hex: '#F5F5F5', group: 'Neutrals & Surfaces', notes: 'Footer & alternating section backgrounds' },
  { name: 'Doc Frame', token: 'Background/Documentation Frame', hex: '#F8F8F8', group: 'Neutrals & Surfaces', notes: 'Design system doc canvas' },
  { name: 'Base White', token: 'Background/Base', hex: '#FCFCFC', group: 'Neutrals & Surfaces', notes: 'Default page background' },
  { name: 'Light Grey', token: 'ACE/Light-Grey', hex: '#FBFCFD', group: 'Neutrals & Surfaces', notes: 'Card & subtle panel surface' },

  { name: 'Annotation Purple', token: 'Annotation/Documentation', hex: '#9747FF', group: 'Documentation', notes: 'Spec headings & component annotations' },
  { name: 'Annotation Magenta', token: 'Annotation/Default', hex: '#FF2EAF', group: 'Documentation', notes: 'Spacing & redline callouts' },
  { name: 'Annotation Green', token: 'Annotation/Alt-Green', hex: '#52DF78', group: 'Documentation', notes: 'Alternate layout measurements' },
];

export interface TypographyStyleSpec {
  role: string;
  sizePx: number;
  lineHeightPx: number;
  weight: number;
  weightLabel: string;
  sample: string;
}

export const TYPOGRAPHY_STYLES: TypographyStyleSpec[] = [
  { role: 'H1 (Desktop / Banner)', sizePx: 39.81, lineHeightPx: 47.77, weight: 500, weightLabel: 'Medium (500)', sample: "Europe's Mobility Companion" },
  { role: 'H1 (Compact / 14px base)', sizePx: 34.84, lineHeightPx: 41.81, weight: 500, weightLabel: 'Medium (500)', sample: 'Travel Safely with ACE' },
  { role: 'H2', sizePx: 33.18, lineHeightPx: 39.82, weight: 900, weightLabel: 'Black (900)', sample: 'Roadside Assistance & Club Benefits' },
  { role: 'H3', sizePx: 27.65, lineHeightPx: 33.18, weight: 900, weightLabel: 'Black (900)', sample: 'Compare Plans Side by Side' },
  { role: 'H4', sizePx: 23.04, lineHeightPx: 27.65, weight: 900, weightLabel: 'Black (900)', sample: 'Exclusive Benefits for Members' },
  { role: 'H5', sizePx: 20.16, lineHeightPx: 24.19, weight: 500, weightLabel: 'Medium (500)', sample: 'Latest Traffic & Mobility Updates' },
  { role: 'Body-Extra', sizePx: 24.19, lineHeightPx: 33.87, weight: 300, weightLabel: 'Light (300)', sample: 'Far more than roadside assistance — 24/7 protection across Europe.' },
  { role: 'Body-Big', sizePx: 19.2, lineHeightPx: 23.52, weight: 300, weightLabel: 'Light (300)', sample: 'With ACE coverage you enjoy comprehensive peace of mind on every trip.' },
  { role: 'Body (Default)', sizePx: 16, lineHeightPx: 22.4, weight: 300, weightLabel: 'Light (300)', sample: 'Body copy set in Fira Sans Light (#333333) with clear hierarchy for editorial readability.' },
  { role: 'Body (Bold)', sizePx: 16, lineHeightPx: 22.4, weight: 900, weightLabel: 'Black (900)', sample: 'Important notice for ACE members.' },
  { role: 'Body-Small', sizePx: 13.33, lineHeightPx: 18.66, weight: 300, weightLabel: 'Light (300)', sample: 'Terms, conditions, and plan eligibility apply from the start of coverage.' },
  { role: 'UI-Text', sizePx: 16, lineHeightPx: 16, weight: 900, weightLabel: 'Black (900)', sample: 'Explore Plans' },
  { role: 'UI-Text-Small', sizePx: 13.33, lineHeightPx: 13.33, weight: 900, weightLabel: 'Black (900)', sample: 'Learn more' },
  { role: 'Overline', sizePx: 13.33, lineHeightPx: 16, weight: 300, weightLabel: 'Light (300)', sample: 'ACE CLUB MAGAZINE' },
];

export const BREAKPOINTS = [
  { name: 'Small', width: 320, description: 'Mobile portrait viewport' },
  { name: 'Medium', width: 768, description: 'Tablet portrait viewport' },
  { name: 'Large', width: 1200, description: 'Small desktop / tablet landscape' },
  { name: 'XLarge', width: 1440, description: 'Standard desktop viewport' },
  { name: 'Wide', width: 1920, description: 'Max-width widescreen viewport' },
];
