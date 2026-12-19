import type { CategoryId } from './categories';

import heroMaroovaImg from '../assets/images/hero_maroova_fashion_1797668937680.jpg';
import shomizSatinImg from '../assets/images/product_shomiz_satin_1797668937485.jpg';
import skirtPleatedImg from '../assets/images/product_skirt_pleated_1797668938040.jpg';
import cropTopImg from '../assets/images/product_crop_top_1797668938180.jpg';
import trousersWideImg from '../assets/images/product_trousers_wide_1797668939250.jpg';
import overallJumpsuitImg from '../assets/images/product_overall_jumpsuit_1797668939276.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    eyebrow: 'کالکشن منتخب مارووا',
    title: 'استایلی مدرن، به ظرافت خودت',
    subtitle:
      'ترکیب شومیز ساتن عاجی و دامن پلیسه شامپاینی برای حضوری لطیف، شیک و هماهنگ با ترندهای روز',
    ctaLabel: 'مشاهده شومیز Aura',
    targetProductId: 'maroova-shomiz-satin',
    image: heroMaroovaImg,
    gradientBg: 'from-[#221b19] via-[#342925] to-[#4c3c34]',
  },
  {
    id: 'slide-overall',
    eyebrow: 'طراحی یک‌تکه و خاص',
    title: 'اورال کمربنددار Vena',
    subtitle:
      'برش دقیق یقه انگلیسی، رنگ اسپرسو ذغالی و فرم راسته برای استایل‌های نیمه‌رسمی و مهمانی',
    ctaLabel: 'بررسی اورال Vena',
    targetProductId: 'maroova-overall-belted',
    image: overallJumpsuitImg,
    gradientBg: 'from-[#221b19] via-[#3a2430] to-[#2b2220]',
  },
  {
    id: 'slide-mix-match',
    eyebrow: 'ست‌های قابل ترکیب',
    title: 'شلوار واید لگ و کراپ‌های مدرن',
    subtitle:
      'رنگ‌های خنثی گرم در کنار رز آلویی برای ساختن استایل‌های متنوع روزمره و جوان‌پسند',
    ctaLabel: 'مشاهده شلوارها',
    targetCategory: 'trousers',
    image: trousersWideImg,
    gradientBg: 'from-[#241c1a] via-[#4a3931] to-[#2d2522]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-blouses',
    tag: 'بالاتنه مدرن',
    title: 'شومیزهای ساتن و لینن',
    subtitle: 'لطیف، خوش‌فرم و چهارفصل',
    categoryId: 'blouses',
    image: shomizSatinImg,
    surfaceGradient: 'from-[#221b19] via-[#3c2d29] to-[#5e3a4b]',
  },
  {
    id: 'quad-skirts',
    tag: 'استایل زنانه',
    title: 'دامن‌های پلیسه و اریب',
    subtitle: 'ریزش روان و رنگ‌های گرم',
    categoryId: 'skirts',
    image: skirtPleatedImg,
    surfaceGradient: 'from-[#29201c] via-[#4a3a31] to-[#6a5244]',
  },
  {
    id: 'quad-crops',
    tag: 'ترند جوان‌پسند',
    title: 'کراپ‌های کبریتی و کرستی',
    subtitle: 'ایده‌آل برای ست‌کردن',
    categoryId: 'crops',
    image: cropTopImg,
    surfaceGradient: 'from-[#2d1c24] via-[#5a2f43] to-[#7a3f5a]',
  },
  {
    id: 'quad-overalls',
    tag: 'استایل یک‌تکه',
    title: 'اورال‌های کمربنددار',
    subtitle: 'شیک، مینیمال و متفاوت',
    categoryId: 'overalls',
    image: overallJumpsuitImg,
    surfaceGradient: 'from-[#1f2421] via-[#314139] to-[#231c1a]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 's-minimal', name: 'Minimal Chic', subtitle: 'استایل مینیمال و تمیز' },
  { id: 's-satin', name: 'Satin Edit', subtitle: 'شومیز و دامن ساتن' },
  { id: 's-linen', name: 'Linen Mood', subtitle: 'پارچه‌های خنک و طبیعی' },
  { id: 's-monochrome', name: 'Warm Neutrals', subtitle: 'پالت عاجی تا اسپرسو' },
  { id: 's-wideleg', name: 'Wide-Leg Fit', subtitle: 'شلوارهای فاق‌بلند' },
  { id: 's-orchid', name: 'Orchid Touch', subtitle: 'تناژ امضای مارووا' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 's-mix', name: 'Mix & Match', subtitle: 'ست‌کردن آسان آیتم‌ها' },
  { id: 's-casual', name: 'Modern Casual', subtitle: 'راحت و شیک برای هر روز' },
  { id: 's-evening', name: 'Soft Evening', subtitle: 'انتخاب‌های مهمانی' },
  { id: 's-pleat', name: 'Fine Pleats', subtitle: 'پلیسه‌های منظم و لطیف' },
  { id: 's-capsule', name: 'Capsule Closet', subtitle: 'کمد کپسولی هوشمند' },
  { id: 's-trend', name: 'Maroova Trend', subtitle: 'مدل‌های به‌روز دخترانه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-blouses',
    title: 'ست شومیز و دامن میدی',
    subtitle: 'ترکیبی ظریف برای استایل‌های روزمره و نیمه‌رسمی',
    categoryId: 'skirts',
    image: skirtPleatedImg,
  },
  {
    id: 'spot-trousers',
    title: 'شلوار واید لگ و کراپ‌های ترند',
    subtitle: 'هماهنگی کامل فرم آزاد پایین‌تنه با بالاتنه فیت',
    categoryId: 'trousers',
    image: trousersWideImg,
  },
];
