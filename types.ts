export interface LogoSettings {
  brandName: string;
  tagline: string;
  style: LogoStyle;
  colorPalette: ColorPalette;
  concept: LogoConcept;
  background: 'white' | 'dark' | 'gradient';
}

export enum LogoStyle {
  MINIMALIST = 'Minimalist & Clean',
  LUXURY = 'Luxury & Elegant',
  MODERN = 'Modern & Geometric',
  CLASSIC = 'Classic & Traditional',
  BOLD = 'Bold & Strong',
}

export enum ColorPalette {
  NAVY_GOLD = 'Navy Blue & Gold',
  BLACK_WHITE = 'Black & White',
  EMERALD_SLATE = 'Emerald Green & Slate',
  BURGUNDY_CREAM = 'Burgundy & Cream',
  TEAL_GREY = 'Teal & Charcoal',
  CUSTOM = 'Custom',
}

export enum LogoConcept {
  MONOGRAM = 'Monogram (Initials)',
  BUILDING = 'Building/Skyline Icon',
  ABSTRACT = 'Abstract Shape',
  KEY_HOME = 'Key & Home Symbol',
  TYPOGRAPHIC = 'Pure Typography',
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}
