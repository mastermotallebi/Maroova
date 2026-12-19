export type CategoryId =
  | 'all'
  | 'blouses'
  | 'skirts'
  | 'crops'
  | 'trousers'
  | 'overalls';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک زنانه و دخترانه منتخب در فروشگاه نمونه مارووا',
  },
  {
    id: 'blouses',
    title: 'شومیز',
    shortTitle: 'شومیز',
    description: 'شومیزهای ساتن، پوپلین و لینن خوش‌فرم برای استایل روزمره و شیک',
  },
  {
    id: 'skirts',
    title: 'دامن',
    shortTitle: 'دامن',
    description: 'دامن‌های پلیسه میدی و ساتن اریب با ایستایی لطیف و مدرن',
  },
  {
    id: 'crops',
    title: 'کراپ',
    shortTitle: 'کراپ',
    description: 'کراپ‌های کبریتی، بافت و کرستی مناسب ست‌کردن با دامن و شلوار فاق‌بلند',
  },
  {
    id: 'trousers',
    title: 'شلوار',
    shortTitle: 'شلوار',
    description: 'شلوارهای واید لگ پیلی‌دار و راسته لینن با تن‌خور کشیده و مرتب',
  },
  {
    id: 'overalls',
    title: 'اورال',
    shortTitle: 'اورال',
    description: 'اورال‌های کمربنددار و مینیمال برای استایل یک‌تکه و متفاوت',
  },
];
