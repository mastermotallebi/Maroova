export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const MAROOVA_LOGO_PATH = `${import.meta.env.BASE_URL}assets/aistudio/626299557_17907731742354038_8489717811409343519_n_b9147318.jpg`;

export const BRAND: BrandConfig = {
  id: 'maroova',
  persianName: 'مارووا',
  latinName: 'Maroova',
  domainTitle: 'فروشگاه آنلاین پوشاک زنانه و دخترانه',
  slogan: 'استایلی مدرن، به ظرافت خودت',
  description:
    'پیش‌نمایش فروشگاه اینترنتی مارووا برای نمایش شومیز، دامن، کراپ، شلوار و اورال زنانه و دخترانه با تمرکز بر استایل‌های مدرن، کژوال، قابلیت ست‌کردن و مدل‌های به‌روز.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، مشخصات و موجودی‌ها صرفاً نمونه هستند.',
  logoUrl: MAROOVA_LOGO_PATH,
  palette: {
    // Extracted from the attached Maroova portrait & pink orchid lily
    primary: '#8f3f63',
    primaryHover: '#743150',
    primarySoft: 'rgba(143, 63, 99, 0.1)',
    secondary: '#4d6457',
    background: '#faf8f5',
    surface: '#ffffff',
    surfaceAlt: '#f2ece6',
    text: '#211b19',
    muted: '#695c55',
    border: '#e7dfd7',
    dark: '#221b19',
    darkElevated: '#2f2623',
  },
  searchKeywords: [
    'شومیز ساتن',
    'دامن پلیسه',
    'کراپ بافت',
    'شلوار واید لگ',
    'اورال کمربنددار',
    'شومیز لینن',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
