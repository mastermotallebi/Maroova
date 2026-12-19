import type { CategoryId } from './categories';

import shomizSatinImg from '../assets/images/product_shomiz_satin_1797668937485.jpg';
import skirtPleatedImg from '../assets/images/product_skirt_pleated_1797668938040.jpg';
import cropTopImg from '../assets/images/product_crop_top_1797668938180.jpg';
import trousersWideImg from '../assets/images/product_trousers_wide_1797668939250.jpg';
import overallJumpsuitImg from '../assets/images/product_overall_jumpsuit_1797668939276.jpg';
import shomizLinenSvg from '../assets/images/product_shomiz_linen.svg';
import skirtSatinSvg from '../assets/images/product_skirt_satin.svg';
import cropCorsetSvg from '../assets/images/product_crop_corset.svg';
import trousersLinenSvg from '../assets/images/product_trousers_linen.svg';
import overallSummerSvg from '../assets/images/product_overall_summer.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'maroova-shomiz-satin',
    title: 'شومیز ساتن دکمه‌مرواریدی مارووا مدل Aura',
    englishModel: 'Maroova Aura Satin Shirt',
    brandName: 'Maroova',
    categoryId: 'blouses',
    categoryLabel: 'شومیز',
    image: shomizSatinImg,
    gallery: [shomizSatinImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'شومیز خوش‌فرم از ساتن مات لطیف با دکمه‌های مرواریدی ریز و یقه کلاسیک، مناسب ست‌کردن با دامن پلیسه یا شلوار فاق‌بلند.',
    fullDescription:
      'شومیز نمونه مدل Aura با برش ظریف سرشانه و مچ مرتب، برای استایل‌های نیمه‌رسمی، مهمانی و کژوال شیک طراحی شده است. این اطلاعات و قیمت صرفاً جهت نمایش تجربه انتخاب رنگ و سایز در پیش‌نمایش مارووا قرار گرفته‌اند.',
    variants: [
      {
        id: 'aura-ivory-36',
        label: 'سفید عاجی · سایز ۳۶ / S',
        colorName: 'سفید عاجی',
        colorHex: '#f3ede4',
        optionGroupLabel: 'سایز',
        optionValue: '36 / S',
        price: 1680000,
        originalPrice: 1950000,
        stock: 8,
        image: shomizSatinImg,
      },
      {
        id: 'aura-ivory-38',
        label: 'سفید عاجی · سایز ۳۸ / M',
        colorName: 'سفید عاجی',
        colorHex: '#f3ede4',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 1680000,
        originalPrice: 1950000,
        stock: 11,
        image: shomizSatinImg,
      },
      {
        id: 'aura-ivory-40',
        label: 'سفید عاجی · سایز ۴۰ / L',
        colorName: 'سفید عاجی',
        colorHex: '#f3ede4',
        optionGroupLabel: 'سایز',
        optionValue: '40 / L',
        price: 1720000,
        stock: 5,
        image: shomizSatinImg,
      },
      {
        id: 'aura-rose-38',
        label: 'رز کدر · سایز ۳۸ / M',
        colorName: 'رز کدر',
        colorHex: '#9e5d79',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 1720000,
        originalPrice: 1950000,
        stock: 4,
        image: shomizSatinImg,
      },
      {
        id: 'aura-rose-40',
        label: 'رز کدر · سایز ۴۰ / L',
        colorName: 'رز کدر',
        colorHex: '#9e5d79',
        optionGroupLabel: 'سایز',
        optionValue: '40 / L',
        price: 1720000,
        stock: 0,
        image: shomizSatinImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن ابریشم‌نما با درخشش ملایم مات' },
      { label: 'فرم و قواره', value: 'کلاسیک متناسب (Regular Fit)' },
      { label: 'نوع یقه و آستین', value: 'یقه برگردان کلاسیک · آستین بلند مچ‌دار' },
      { label: 'قد لباس (نمونه)', value: 'حدود ۶۴ سانتی‌متر در سایز ۳۸' },
      { label: 'فصل مناسب', value: 'چهارفصل (به‌ویژه بهار و پاییز)' },
      { label: 'نگهداری و شستشو', value: 'شستشوی ملایم با آب سرد و اتوکشی غیرمستقیم' },
    ],
    faqs: [
      {
        question: 'آیا این شومیز بدن‌نما است؟',
        answer:
          'در این محصول نمونه، پارچه ساتن با تراکم متوسط در نظر گرفته شده است؛ با این حال برای رنگ‌های روشن‌تر مانند سفید عاجی، پوشیدن تاپ هم‌رنگ زیر کار توصیه می‌شود.',
      },
      {
        question: 'برای ست‌کردن روزمره چه پایین‌تنه‌ای مناسب است؟',
        answer:
          'ترکیب این شومیز با شلوار واید لگ موکا یا دامن پلیسه شامپاینی یک استایل هماهنگ و مدرن می‌سازد.',
      },
    ],
  },
  {
    id: 'maroova-skirt-pleated',
    title: 'دامن پلیسه میدی شامپاینی مارووا مدل Liana',
    englishModel: 'Maroova Liana Pleated Skirt',
    brandName: 'Maroova',
    categoryId: 'skirts',
    categoryLabel: 'دامن',
    image: skirtPleatedImg,
    gallery: [skirtPleatedImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 2,
    shortDescription:
      'دامن میدی پلیسه ریز با کمر صاف و ریزش پارچه روان در تناژ کرم شامپاینی.',
    fullDescription:
      'مدل نمونه Liana با پلیسه‌های منظم و ایستایی سبک، انتخابی ظریف برای دورهمی‌ها، قرارهای روزانه و استایل‌های مینیمال است. جزئیات و قیمت‌ها جهت نمایش در قالب فروشگاهی مارووا درج شده‌اند.',
    variants: [
      {
        id: 'liana-champagne-36',
        label: 'کرم شامپاینی · سایز ۳۶ / S',
        colorName: 'کرم شامپاینی',
        colorHex: '#e3d1b8',
        optionGroupLabel: 'سایز',
        optionValue: '36 / S',
        price: 1590000,
        originalPrice: 1850000,
        stock: 9,
        image: skirtPleatedImg,
      },
      {
        id: 'liana-champagne-38',
        label: 'کرم شامپاینی · سایز ۳۸ / M',
        colorName: 'کرم شامپاینی',
        colorHex: '#e3d1b8',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 1590000,
        originalPrice: 1850000,
        stock: 14,
        image: skirtPleatedImg,
      },
      {
        id: 'liana-espresso-38',
        label: 'قهوه‌ای اسپرسو · سایز ۳۸ / M',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4b3b34',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 1640000,
        stock: 6,
        image: skirtPleatedImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ حریر پلیسه‌شده دارای آستر لطیف' },
      { label: 'قد دامن', value: 'میدی (حدود ۸۲ سانتی‌متر)' },
      { label: 'نحوه بسته‌شدن', value: 'زیپ مخفی پهلو و کمر فیت' },
      { label: 'نگهداری', value: 'آویزان نگه‌داری شود تا فرم پلیسه‌ها حفظ شود' },
    ],
    faqs: [
      {
        question: 'آیا دامن پس از شستشو پلیسه خود را از دست می‌دهد؟',
        answer:
          'در اطلاعات نمونه این مدل، شستشو با دست و خشک‌کردن روی چوب‌لباسی بدون فشردن توصیه شده تا خطوط پلیسه مرتب بمانند.',
      },
    ],
  },
  {
    id: 'maroova-trousers-wide',
    title: 'شلوار واید لگ فاق‌بلند پیلی‌دار مارووا مدل Solin',
    englishModel: 'Maroova Solin Wide Trousers',
    brandName: 'Maroova',
    categoryId: 'trousers',
    categoryLabel: 'شلوار',
    image: trousersWideImg,
    gallery: [trousersWideImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 3,
    shortDescription:
      'شلوار پارچه‌ای واید لگ در رنگ موکا تاوپ با پیلی‌های مرتب جلو و ایستایی کشیده.',
    fullDescription:
      'شلوار نمونه Solin با فاق بلند و پاچه گشاد استاندارد، قد را کشیده‌تر نشان می‌دهد و به سادگی با انواع کراپ بافت و شومیز ساتن ست می‌شود.',
    variants: [
      {
        id: 'solin-mocha-36',
        label: 'موکا تاوپ · سایز ۳۶ / S',
        colorName: 'موکا تاوپ',
        colorHex: '#7a6353',
        optionGroupLabel: 'سایز',
        optionValue: '36 / S',
        price: 1890000,
        originalPrice: 2200000,
        stock: 7,
        image: trousersWideImg,
      },
      {
        id: 'solin-mocha-38',
        label: 'موکا تاوپ · سایز ۳۸ / M',
        colorName: 'موکا تاوپ',
        colorHex: '#7a6353',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 1890000,
        originalPrice: 2200000,
        stock: 10,
        image: trousersWideImg,
      },
      {
        id: 'solin-mocha-40',
        label: 'موکا تاوپ · سایز ۴۰ / L',
        colorName: 'موکا تاوپ',
        colorHex: '#7a6353',
        optionGroupLabel: 'سایز',
        optionValue: '40 / L',
        price: 1940000,
        stock: 6,
        image: trousersWideImg,
      },
      {
        id: 'solin-black-38',
        label: 'مشکی کلاسیک · سایز ۳۸ / M',
        colorName: 'مشکی کلاسیک',
        colorHex: '#231f20',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 1890000,
        stock: 5,
        image: trousersWideImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مازراتی لطیف بدون چروک‌پذیری زیاد' },
      { label: 'مدل فاق و پاچه', value: 'فاق‌بلند · پاچه واید لگ با پیلی جلو' },
      { label: 'قد شلوار (نمونه)', value: '۱۰۶ سانتی‌متر' },
      { label: 'جزئیات طراحی', value: 'پل کمربند پهن و دو جیب جانبی کاربردی' },
    ],
    faqs: [
      {
        question: 'این شلوار برای چه استایل‌هایی مناسب‌تر است؟',
        answer:
          'هم با کفش کتانی سفید و کراپ برای استایل کژوال و هم با شومیز ساتن و صندل پاشنه‌دار برای موقعیت‌های رسمی‌تر هماهنگ می‌شود.',
      },
    ],
  },
  {
    id: 'maroova-crop-ribbed',
    title: 'کراپ تاپ کبریتی یقه مربعی مارووا مدل Nila',
    englishModel: 'Maroova Nila Knit Crop',
    brandName: 'Maroova',
    categoryId: 'crops',
    categoryLabel: 'کراپ',
    image: cropTopImg,
    gallery: [cropTopImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کراپ بافت ریز کبریتی با یقه مربعی شیک در رنگ رز آلویی ملایم، مناسب استایل‌های لایه‌لایه.',
    fullDescription:
      'کراپ Nila با بافت لطیف و کشسانی متعادل، گزینه‌ای عالی برای زیر شومیزهای اورسایز یا ست‌کردن مستقیم با شلوارهای واید لگ و دامن‌های فاق‌بلند است.',
    variants: [
      {
        id: 'nila-plum-s',
        label: 'رز آلویی · سایز S/M',
        colorName: 'رز آلویی',
        colorHex: '#8d5b68',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (36–38)',
        price: 780000,
        originalPrice: 920000,
        stock: 15,
        image: cropTopImg,
      },
      {
        id: 'nila-plum-l',
        label: 'رز آلویی · سایز M/L',
        colorName: 'رز آلویی',
        colorHex: '#8d5b68',
        optionGroupLabel: 'سایز',
        optionValue: 'M / L (40–42)',
        price: 780000,
        originalPrice: 920000,
        stock: 9,
        image: cropTopImg,
      },
      {
        id: 'nila-ivory-s',
        label: 'کرم شیری · سایز S/M',
        colorName: 'کرم شیری',
        colorHex: '#ede5d9',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (36–38)',
        price: 760000,
        stock: 12,
        image: cropTopImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'بافت نخی ریز کبریتی با کشسانی ملایم' },
      { label: 'مدل یقه', value: 'مربعی ظریف با دوخت لبه‌دوزی‌شده' },
      { label: 'قد کار (نمونه)', value: 'حدود ۴۱ سانتی‌متر' },
      { label: 'کاربرد', value: 'تنهایی در فصل گرم یا زیر شومیز اورسایز و کت' },
    ],
    faqs: [
      {
        question: 'آیا سایزبندی کراپ Nila قالب استاندارد دارد؟',
        answer:
          'به دلیل کشسانی بافت کبریتی در مدل نمونه، هر دو بازه سایزی S/M و M/L انعطاف مناسبی دارند.',
      },
    ],
  },
  {
    id: 'maroova-overall-belted',
    title: 'اورال مجلسی کمربنددار مارووا مدل Vena',
    englishModel: 'Maroova Vena Belted Jumpsuit',
    brandName: 'Maroova',
    categoryId: 'overalls',
    categoryLabel: 'اورال',
    image: overallJumpsuitImg,
    gallery: [overallJumpsuitImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن خاص',
    bestSellerRank: 5,
    shortDescription:
      'اورال یک‌تکه رسمی و مدرن در رنگ اسپرسو ذغالی با کمربند سگک‌دار و پاچه راسته.',
    fullDescription:
      'اگر به دنبال یک استایل شیک، یک‌دست و بی‌دغدغه هستید، اورال نمونه Vena با یقه انگلیسی ظریف و کمر تعریف‌شده، انتخابی شاخص برای مهمانی‌ها و موقعیت‌های خاص است.',
    variants: [
      {
        id: 'vena-espresso-36',
        label: 'اسپرسو ذغالی · سایز ۳۶ / S',
        colorName: 'اسپرسو ذغالی',
        colorHex: '#3f3734',
        optionGroupLabel: 'سایز',
        optionValue: '36 / S',
        price: 2890000,
        originalPrice: 3350000,
        stock: 6,
        image: overallJumpsuitImg,
      },
      {
        id: 'vena-espresso-38',
        label: 'اسپرسو ذغالی · سایز ۳۸ / M',
        colorName: 'اسپرسو ذغالی',
        colorHex: '#3f3734',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 2890000,
        originalPrice: 3350000,
        stock: 8,
        image: overallJumpsuitImg,
      },
      {
        id: 'vena-espresso-40',
        label: 'اسپرسو ذغالی · سایز ۴۰ / L',
        colorName: 'اسپرسو ذغالی',
        colorHex: '#3f3734',
        optionGroupLabel: 'سایز',
        optionValue: '40 / L',
        price: 2950000,
        stock: 3,
        image: overallJumpsuitImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ گاباردین با ایستایی رسمی و صاف' },
      { label: 'یقه و آستین', value: 'یقه انگلیسی ظریف · آستین بلند مچ‌دار' },
      { label: 'اکسسوری همراه', value: 'کمربند هم‌رنگ پارچه‌ای با سگک فلزی' },
      { label: 'مدل پاچه', value: 'راسته بلند با خط اتوی مرتب' },
    ],
    faqs: [
      {
        question: 'آیا کمربند اورال قابل جدا شدن است؟',
        answer:
          'بله، در طراحی نمونه این مدل کمربند از پل‌ها جدا می‌شود و می‌توانید با کمربند چرمی مشکی یا کرم نیز جایگزین کنید.',
      },
    ],
  },
  {
    id: 'maroova-shomiz-linen',
    title: 'شومیز لینن اورسایز راه‌راه محو مارووا مدل Dara',
    englishModel: 'Maroova Dara Linen Shirt',
    brandName: 'Maroova',
    categoryId: 'blouses',
    categoryLabel: 'شومیز',
    image: shomizLinenSvg,
    gallery: [shomizLinenSvg],
    hasVariants: false,
    bestSellerRank: 6,
    shortDescription:
      'شومیز آزاد و خنک با راه‌راه‌های ظریف رز کدر روی زمینه نباتی و جیب سینه کاربردی.',
    fullDescription:
      'مدل نمونه Dara مناسب استایل‌های روزمره و کژوال بهاره و تابستانه است. می‌توانید آن را به‌صورت باز روی کراپ تاپ یا گره‌زده با شلوار لینن ست کنید.',
    variants: [
      {
        id: 'dara-linen-free',
        label: 'نباتی راه‌راه · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'نباتی راه‌راه',
        colorHex: '#ede6dd',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (36–42)',
        price: 1320000,
        originalPrice: 1520000,
        stock: 16,
        image: shomizLinenSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن نخی سبک و تنفس‌پذیر' },
      { label: 'قواره', value: 'آزاد و اورسایز (Oversized)' },
      { label: 'مناسب برای', value: 'سایز ۳۶ تا ۴۲' },
    ],
    faqs: [],
  },
  {
    id: 'maroova-skirt-satin',
    title: 'دامن ساتن برش اریب رنگ ارکیده مارووا مدل Rina',
    englishModel: 'Maroova Rina Bias Satin Skirt',
    brandName: 'Maroova',
    categoryId: 'skirts',
    categoryLabel: 'دامن',
    image: skirtSatinSvg,
    gallery: [skirtSatinSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'دامن میدی با برش اریب و ریزش لطیف در رنگ شاخص ارکیده آلویی مارووا.',
    fullDescription:
      'دامن Rina با الهام از تناژ گل ارکیده در هویت بصری مارووا، انتخابی چشم‌نواز برای ست‌کردن با شومیز عاجی و کراپ کرم است.',
    variants: [
      {
        id: 'rina-orchid-36',
        label: 'ارکیده آلویی · سایز ۳۶ / S',
        colorName: 'ارکیده آلویی',
        colorHex: '#8f3f63',
        optionGroupLabel: 'سایز',
        optionValue: '36 / S',
        price: 1480000,
        originalPrice: 1720000,
        stock: 7,
        image: skirtSatinSvg,
      },
      {
        id: 'rina-orchid-38',
        label: 'ارکیده آلویی · سایز ۳۸ / M',
        colorName: 'ارکیده آلویی',
        colorHex: '#8f3f63',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 1480000,
        originalPrice: 1720000,
        stock: 9,
        image: skirtSatinSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن ال ایکس با لطافت و درخشش ابریشمی' },
      { label: 'الگوی برش', value: 'برش اریب (Bias Cut) برای نشست طبیعی روی اندام' },
      { label: 'کمر', value: 'کش‌دوزی مخفی صاف از جلو' },
    ],
    faqs: [],
  },
  {
    id: 'maroova-crop-corset',
    title: 'کراپ کرستی بنددار عاجی مارووا مدل Mira',
    englishModel: 'Maroova Mira Corset Crop',
    brandName: 'Maroova',
    categoryId: 'crops',
    categoryLabel: 'کراپ',
    image: cropCorsetSvg,
    gallery: [cropCorsetSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'کراپ مجلسی با خطوط فرم‌دهنده عمودی و دکمه‌های تزئینی ظریف در رنگ سفید عاجی.',
    fullDescription:
      'مدل نمونه Mira برای مهمانی‌ها و استایل‌های مدرن زیر کت یا روی دامن ساتن اریب طراحی شده است.',
    variants: [
      {
        id: 'mira-ivory-38',
        label: 'سفید عاجی · سایز ۳۸ / M',
        colorName: 'سفید عاجی',
        colorHex: '#f4ece2',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 960000,
        stock: 10,
        image: cropCorsetSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ لنین آستردار با خطوط فرم‌دهنده' },
      { label: 'جزئیات', value: 'ردیف دکمه مرواریدی در مرکز جلو' },
      { label: 'نوع بند', value: 'بند پهن ثابت و راحت' },
    ],
    faqs: [],
  },
  {
    id: 'maroova-trousers-linen',
    title: 'شلوار لینن راسته رنگ شنی مارووا مدل Ava',
    englishModel: 'Maroova Ava Linen Trousers',
    brandName: 'Maroova',
    categoryId: 'trousers',
    categoryLabel: 'شلوار',
    image: trousersLinenSvg,
    gallery: [trousersLinenSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'شلوار راسته خنک با دوخت مرتب و جیب مایل پهلو، هماهنگ با شومیزهای روشن.',
    fullDescription:
      'شلوار نمونه Ava یکی از پایه‌ای‌ترین آیتم‌های کمد کپسولی بهاره و تابستانه است که به راحتی با تی‌شرت، کراپ و شومیز ترکیب می‌شود.',
    variants: [
      {
        id: 'ava-sand-36',
        label: 'بژ شنی · سایز ۳۶ / S',
        colorName: 'بژ شنی',
        colorHex: '#c9b8a5',
        optionGroupLabel: 'سایز',
        optionValue: '36 / S',
        price: 1490000,
        stock: 12,
        image: trousersLinenSvg,
      },
      {
        id: 'ava-sand-38',
        label: 'بژ شنی · سایز ۳۸ / M',
        colorName: 'بژ شنی',
        colorHex: '#c9b8a5',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 1490000,
        stock: 7,
        image: trousersLinenSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن کتان ترکیبی سبک و خوش‌ایست' },
      { label: 'فرم پاچه', value: 'راسته (Straight Fit)' },
      { label: 'جیب', value: 'دو جیب مایل کاربردی در طرفین' },
    ],
    faqs: [],
  },
  {
    id: 'maroova-overall-sage',
    title: 'اورال بدون آستین سبز سدری مارووا مدل Hana',
    englishModel: 'Maroova Hana Sage Overall',
    brandName: 'Maroova',
    categoryId: 'overalls',
    categoryLabel: 'اورال',
    image: overallSummerSvg,
    gallery: [overallSummerSvg],
    hasVariants: true,
    shortDescription:
      'اورال خنک تابستانی با یقه هفت چپ‌وراست و کمربند گره‌ای در رنگ سبز سدری لطیف.',
    fullDescription:
      'اورال نمونه Hana با رنگ الهام‌گرفته از برگ‌های اکالیپتوس، استایلی متفاوت، جوان‌پسند و آرام برای روزهای گرم سال می‌سازد.',
    variants: [
      {
        id: 'hana-sage-38',
        label: 'سبز سدری · سایز ۳۸ / M',
        colorName: 'سبز سدری',
        colorHex: '#4d6457',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 2150000,
        originalPrice: 2450000,
        stock: 6,
        image: overallSummerSvg,
      },
      {
        id: 'hana-sage-40',
        label: 'سبز سدری · سایز ۴۰ / L',
        colorName: 'سبز سدری',
        colorHex: '#4d6457',
        optionGroupLabel: 'سایز',
        optionValue: '40 / L',
        price: 2150000,
        stock: 4,
        image: overallSummerSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن ویسکوز خنک و ریزش‌دار' },
      { label: 'مدل یقه', value: 'یقه هفت ظریف بدون آستین' },
      { label: 'کمربند', value: 'بند پارچه‌ای هم‌رنگ گره‌ای' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
