import type { CategoryId } from './categories';

import shomizSatinImg from '../assets/images/product_shomiz_satin_1797668937485.jpg';
import skirtPleatedImg from '../assets/images/product_skirt_pleated_1797668938040.jpg';
import cropTopImg from '../assets/images/product_crop_top_1797668938180.jpg';
import trousersWideImg from '../assets/images/product_trousers_wide_1797668939250.jpg';
import overallJumpsuitImg from '../assets/images/product_overall_jumpsuit_1797668939276.jpg';
import shomizLinenSvg from '../assets/images/product_shomiz_linen.svg';
import skirtSatinSvg from '../assets/images/product_skirt_satin.svg';
import overallSummerSvg from '../assets/images/product_overall_summer.svg';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-shomiz',
    title: 'شومیز ساتن',
    coverImage: shomizSatinImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'شومیز دکمه‌مرواریدی Aura',
        caption: 'درخشش ملایم ساتن مات در دو رنگ سفید عاجی و رز کدر برای استایل‌های شیک و به‌روز.',
        accentLabel: 'کالکشن شومیز',
        targetProductId: 'maroova-shomiz-satin',
        gradientClass: 'from-[#221b19] via-[#4a2e3a] to-[#221b19]',
      },
      {
        id: 'st-1-2',
        headline: 'ست‌کردن آسان با دامن و شلوار',
        caption: 'در صفحه محصول می‌توانید رنگ، سایز و موجودی نمونه هر نسخه را بررسی و انتخاب کنید.',
        accentLabel: 'پیشنهاد ست',
        targetProductId: 'maroova-skirt-pleated',
        gradientClass: 'from-[#261f1c] via-[#513f35] to-[#221b19]',
      },
    ],
  },
  {
    id: 'story-skirt',
    title: 'دامن پلیسه',
    coverImage: skirtPleatedImg,
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ریزش روان دامن میدی Liana',
        caption: 'پلیسه‌های منظم و رنگ شامپاینی گرم؛ هماهنگ با شومیز روشن و کراپ بافت.',
        accentLabel: 'کالکشن دامن',
        targetProductId: 'maroova-skirt-pleated',
        gradientClass: 'from-[#29201c] via-[#564236] to-[#221b19]',
      },
    ],
  },
  {
    id: 'story-crop',
    title: 'کراپ بافت',
    coverImage: cropTopImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'کراپ کبریتی یقه مربعی Nila',
        caption: 'رنگ رز آلویی ملایم، مناسب استایل‌های لایه‌لایه زیر شومیز لینن یا کت.',
        accentLabel: 'کالکشن کراپ',
        targetProductId: 'maroova-crop-ribbed',
        gradientClass: 'from-[#2c1c23] via-[#68344c] to-[#221b19]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'واید لگ',
    coverImage: trousersWideImg,
    badge: 'ترند',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شلوار فاق‌بلند Solin',
        caption: 'فرم واید لگ پیلی‌دار در رنگ موکا تاوپ برای کشیده‌تر دیده‌شدن استایل.',
        accentLabel: 'کالکشن شلوار',
        targetProductId: 'maroova-trousers-wide',
        gradientClass: 'from-[#221b19] via-[#4f3d33] to-[#1f1917]',
      },
    ],
  },
  {
    id: 'story-overall',
    title: 'اورال خاص',
    coverImage: overallJumpsuitImg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'اورال رسمی کمربنددار Vena',
        caption: 'یک انتخاب یک‌دست و متفاوت در رنگ اسپرسو ذغالی با کمربند هم‌رنگ.',
        accentLabel: 'کالکشن اورال',
        targetProductId: 'maroova-overall-belted',
        gradientClass: 'from-[#201918] via-[#3c2f2b] to-[#1d1716]',
      },
    ],
  },
  {
    id: 'story-orchid',
    title: 'رنگ ارکیده',
    coverImage: skirtSatinSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'دامن ساتن اریب Rina',
        caption: 'تناژ امضای مارووا در یک برش اریب لطیف و زنانه.',
        accentLabel: 'امضای رنگ برند',
        targetProductId: 'maroova-skirt-satin',
        gradientClass: 'from-[#2d1a23] via-[#703350] to-[#221b19]',
      },
    ],
  },
  {
    id: 'story-linen',
    title: 'لینن آزاد',
    coverImage: shomizLinenSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'شومیز اورسایز راه‌راه Dara',
        caption: 'تنفس‌پذیر و سبک برای روزهای بهاره و تابستانه؛ عالی برای لایه‌بندی.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'maroova-shomiz-linen',
        gradientClass: 'from-[#251f1c] via-[#53433a] to-[#221b19]',
      },
    ],
  },
  {
    id: 'story-sage',
    title: 'سبز سدری',
    coverImage: overallSummerSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'اورال تابستانی Hana',
        caption: 'رنگ الهام‌گرفته از برگ‌های اکالیپتوس در کنار کمربند گره‌ای لطیف.',
        accentLabel: 'استایل خنک',
        targetProductId: 'maroova-overall-sage',
        gradientClass: 'from-[#1d2420] via-[#3c5246] to-[#1b1f1d]',
      },
    ],
  },
];
