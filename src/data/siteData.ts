export type MainCategory = 'all' | 'elevator' | 'wood';

export type SubCategory =
  | 'all'
  | 'residential-panoramic'
  | 'industrial-cargo'
  | 'accessibility-stair'
  | 'control-mechanics'
  | 'ceiling-lighting'
  | 'cabinet-mdf';

export interface PortfolioItem {
  id: string;
  code: string;
  title: string;
  category: 'elevator' | 'wood';
  subCategory: Exclude<SubCategory, 'all'>;
  subCategoryLabel: string;
  description: string;
  src: string;
  featured?: boolean;
}

export interface PhoneEntry {
  id: string;
  label: string;
  number: string;
  tel: string;
}

export interface ServicePillar {
  id: 'elevator' | 'wood';
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  coverImage: string;
  secondaryImages: string[];
  ctaLabel: string;
}

export const BRAND_INFO = {
  name: 'گروه صنعتی ایران شرق',
  tagline: 'بالابر و آسانسور · دکوراسیون داخلی و مصنوعات چوبی',
  manager: 'جمشیدی',
  logoSrc: '/assets/aistudio/photo_c3db0b6b.jpg',
  officialIntro:
    'گروه صنعتی ایران شرق طراحی، نصب و ساخت انواع بالابرهای آسانسوری مسکونی، صنعتی، تجاری، معلول‌بر و حتی منازلی که آسانسور ندارند با هزینه مناسب و کارشناسی رایگان؛ طراحی و نصب انواع دکوراسیون داخلی منازل، ساختمان‌های اداری و فروشگاه‌ها (MDF).',
  heroHeadline: 'طراحی، ساخت و نصب بالابرهای آسانسوری و دکوراسیون داخلی چوبی',
  heroLead:
    'اجرای تخصصی انواع بالابرهای آسانسوری مسکونی، صنعتی، تجاری، معلول‌بر و منازل فاقد آسانسور، همراه با طراحی و نصب دکوراسیون داخلی چوبی و MDF برای منازل، دفاتر اداری و فروشگاه‌ها — با هزینه مناسب و کارشناسی رایگان.',
};

export const PHONE_NUMBERS: PhoneEntry[] = [
  { id: 'phone-1', label: 'مشاوره و کارشناسی', number: '09195068613', tel: '+989195068613' },
  { id: 'phone-2', label: 'فروش و هماهنگی اجرا', number: '09358951889', tel: '+989358951889' },
  { id: 'phone-3', label: 'پشتیبانی و پیگیری', number: '09200693716', tel: '+989200693716' },
];

export const HERO_HIGHLIGHTS = [
  {
    value: 'پروژه‌های مستند',
    label: 'نمونه‌کارهای واقعی و اجراشده در بخش بالابر و چوب',
  },
  {
    value: 'کارشناسی رایگان',
    label: 'بازدید و اندازه‌گیری تخصصی پیش از شروع اجرا',
  },
  {
    value: 'منازل بدون آسانسور',
    label: 'اجرای پروژه در ساختمان‌های قدیمی و فضاهای محدود',
  },
  {
    value: 'هزینه مناسب',
    label: 'ساخت و اجرای مستقیم بدون واسطه با کیفیت بالا',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'elevator',
    index: '۰۱',
    title: 'طراحی، ساخت و نصب انواع بالابرهای آسانسوری',
    subtitle: 'مسکونی · صنعتی · تجاری · معلول‌بر',
    description:
      'طراحی و اجرای ایمن و استاندارد انواع بالابرهای آسانسوری و کششی برای ساختمان‌های مسکونی، فروشگاه‌ها، کارگاه‌ها، فضاهای صنعتی و به‌ویژه منازلی که فاقد آسانسور هستند؛ با حرکت نرم، تابلو فرمان هوشمند و اشغال حداقل فضا.',
    highlights: [
      'بالابرهای مسکونی و منازل فاقد آسانسور',
      'بالابرهای صنعتی، کارگاهی، تجاری، مغازه‌ای و غذابر',
      'بالابرهای معلول‌بر و پله‌پیما با ایمنی کامل',
      'تابلو برق و اینورتر استاندارد با حرکت نرم و بی‌صدا',
    ],
    coverImage: '/assets/aistudio/work18_c2c6a4d8.JPG',
    secondaryImages: [
      '/assets/aistudio/work20_75c293a2.jpg',
      '/assets/aistudio/work38_36035286.jpg',
    ],
    ctaLabel: 'مشاهده نمونه‌کارهای بالابر',
  },
  {
    id: 'wood',
    index: '۰۲',
    title: 'طراحی و نصب دکوراسیون داخلی و مصنوعات چوبی (MDF)',
    subtitle: 'منازل · ساختمان‌های اداری · فروشگاه‌ها',
    description:
      'اجرای دقیق و چشم‌نواز انواع دکوراسیون داخلی چوبی و MDF شامل سقف‌های کاذب چوبی با نورپردازی مخفی، دیوارپوش، تیرهای دکوراتیو، کابینت آشپزخانه، کمدهای ریلی و پارتیشن‌بندی فضاهای مسکونی، اداری و فروشگاهی.',
    highlights: [
      'اجرای سقف چوبی دکوراتیو با نورپردازی مخفی',
      'دیوارپوش چوبی، قاب‌بندی و فضای نشیمن کلاسیک و مدرن',
      'طراحی و ساخت کابینت و کمدهای ریلی MDF سفارشی',
      'دکوراسیون داخلی ساختمان‌های اداری و فروشگاه‌ها',
    ],
    coverImage: '/assets/aistudio/wood6_56ed0aae.JPG',
    secondaryImages: [
      '/assets/aistudio/wood1_07b24865.JPG',
      '/assets/aistudio/wood7_72b1333a.JPG',
    ],
    ctaLabel: 'مشاهده نمونه‌کارهای دکوراسیون چوبی',
  },
];

export const PROCESS_STEPS = [
  {
    step: '۰۱',
    title: 'تماس و ثبت درخواست',
    detail: 'مشاوره اولیه، بررسی کاربری ساختمان و دریافت اطلاعات پروژه شما.',
  },
  {
    step: '۰۲',
    title: 'بازدید و کارشناسی رایگان',
    detail: 'اندازه‌گیری دقیق محل و پیشنهاد بهترین راهکار فنی با برآورد شفاف.',
  },
  {
    step: '۰۳',
    title: 'طراحی و اجرای پروژه',
    detail: 'ساخت مستقیم با متریال استاندارد و نصب تمیز و ایمن در محل.',
  },
  {
    step: '۰۴',
    title: 'تحویل و پشتیبانی',
    detail: 'تست کامل عملکرد سیستم، تحویل نهایی و همراهی پس از اجرا.',
  },
];

export const SUB_CATEGORY_LABELS: Record<SubCategory, string> = {
  all: 'همه زیرشاخه‌ها',
  'residential-panoramic': 'مسکونی',
  'industrial-cargo': 'صنعتی و کارگاهی',
  'accessibility-stair': 'معلول‌بر و پله‌پیما',
  'control-mechanics': 'تابلو برق',
  'ceiling-lighting': 'سقف چوبی و نورپردازی',
  'cabinet-mdf': 'کابینت و کمد MDF',
};

// All 51 verified uploaded photos (39 elevators + 12 wood decorations)
// Ordered with top highlights from both pillars interleaved in the initial 12 cards
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'work-18',
    code: 'EL-18',
    title: 'بالابر شیشه‌ای پانوراما استوانه‌ای',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'اجرای بالابر خانگی پانوراما با بدنه استیل و شیشه خم در فضای دوبلکس.',
    src: '/assets/aistudio/work18_c2c6a4d8.JPG',
    featured: true,
  },
  {
    id: 'work-20',
    code: 'EL-20',
    title: 'کابین شیشه‌ای و شستی استیل آسانسوری',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'نمای داخلی بالابر پانوراما مجهز به پنل طبقات دیجیتال و نمایشگر LED.',
    src: '/assets/aistudio/work20_75c293a2.jpg',
    featured: true,
  },
  {
    id: 'wood-6',
    code: 'WD-06',
    title: 'سقف چوبی شیب‌دار و تیرهای دکوراتیو سالن',
    category: 'wood',
    subCategory: 'ceiling-lighting',
    subCategoryLabel: 'سقف چوبی و نورپردازی',
    description: 'طراحی و اجرای کامل سقف چوبی، تیرهای نمایان و دیوارپوش هماهنگ در پذیرایی.',
    src: '/assets/aistudio/wood6_56ed0aae.JPG',
    featured: true,
  },
  {
    id: 'work-38',
    code: 'EL-38',
    title: 'کابین لوکس طرح سنگ مشکی با پنل طلایی',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'طراحی داخلی کابین بالابر مسکونی با شستی استیل طلایی و نورپردازی سقفی.',
    src: '/assets/aistudio/work38_36035286.jpg',
    featured: true,
  },
  {
    id: 'work-14',
    code: 'EL-14',
    title: 'بالابر معلول‌بر و پله‌پیما ورودی ساختمان',
    category: 'elevator',
    subCategory: 'accessibility-stair',
    subCategoryLabel: 'معلول‌بر و پله‌پیما',
    description: 'نصب بالابر ریلی معلول‌بر روی پله سنگی ورودی برای تردد ایمن و بدون مانع.',
    src: '/assets/aistudio/work14_96ae78ff.jpg',
    featured: true,
  },
  {
    id: 'wood-1',
    code: 'WD-01',
    title: 'سقف کاذب چوبی راهرو با نورپردازی مخفی',
    category: 'wood',
    subCategory: 'ceiling-lighting',
    subCategoryLabel: 'سقف چوبی و نورپردازی',
    description: 'اجرای سقف چوبی باکس‌دار همراه با نور مخفی گرم و دیوارپوش طرح چوب.',
    src: '/assets/aistudio/wood1_07b24865.JPG',
    featured: true,
  },
  {
    id: 'work-9',
    code: 'EL-09',
    title: 'بالابر آسانسوری حیاط با درب لولایی مدرن',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'نصب بالابر بیرونی در فضای حیاط خلوت با درب ایمن پنجره‌دار و شاسی پوشیده.',
    src: '/assets/aistudio/work9_be4d4bc6.jpg',
    featured: true,
  },
  {
    id: 'work-1',
    code: 'EL-01',
    title: 'بالابر صنعتی و کارگاهی سنگین ریلی',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'بالابر صنعتی پرقدرت مناسب پروژه‌های ساختمانی، کارگاهی و جابه‌جایی بار سنگین.',
    src: '/assets/aistudio/work1_492be4d3.jpg',
    featured: true,
  },
  {
    id: 'wood-7',
    code: 'WD-07',
    title: 'سقف دکوراتیو چوبی با خط نوری مخفی',
    category: 'wood',
    subCategory: 'ceiling-lighting',
    subCategoryLabel: 'سقف چوبی و نورپردازی',
    description: 'ترکیب چوب تیره و روشن با نورپردازی خطی یکدست در ورودی و نشیمن.',
    src: '/assets/aistudio/wood7_72b1333a.JPG',
    featured: true,
  },
  {
    id: 'work-26',
    code: 'EL-26',
    title: 'تابلو فرمان هوشمند با اینورتر LS iS5',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'مونتاژ استاندارد تابلو برق بالابر مجهز به درایو کنترل دور برای حرکت نرم و بی‌صدا.',
    src: '/assets/aistudio/work26_544f26e6.jpg',
    featured: true,
  },
  {
    id: 'work-13',
    code: 'EL-13',
    title: 'بالابر معلول‌بر فضای باز کنار نرده ورودی',
    category: 'elevator',
    subCategory: 'accessibility-stair',
    subCategoryLabel: 'معلول‌بر و پله‌پیما',
    description: 'اجرای بالابر پله‌پیما و سکوی ویلچر در فضای باز حیاط و ورودی ساختمان.',
    src: '/assets/aistudio/work13_a6e68cdc.jpg',
    featured: true,
  },
  {
    id: 'wood-9',
    code: 'WD-09',
    title: 'سقف چوبی دورنگ تراس و ایوان با نورپردازی',
    category: 'wood',
    subCategory: 'ceiling-lighting',
    subCategoryLabel: 'سقف چوبی و نورپردازی',
    description: 'اجرای سقف چوبی مقاوم در برابر رطوبت با ترکیب رنگ سفید و گردویی و چراغ سقفی.',
    src: '/assets/aistudio/wood9_3c243f1c.JPG',
    featured: true,
  },

  // --- Remaining Elevator & Lift Projects ---
  {
    id: 'work-36',
    code: 'EL-36',
    title: 'بالابر خانگی با کابین چوبی هماهنگ با دکور',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'طراحی و ساخت بالابر داخلی منزل دوبلکس با بدنه چوبی و اشغال حداقل فضا.',
    src: '/assets/aistudio/work36_bfd54b69.jpg',
  },
  {
    id: 'work-2',
    code: 'EL-02',
    title: 'بالابر باربر چهار ستونه صنعتی',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'سازه فلزی مقاوم بالابر صنعتی با حفاظ ایمنی کامل در فضای انبار و سوله.',
    src: '/assets/aistudio/work2_da291505.jpg',
  },
  {
    id: 'work-3',
    code: 'EL-03',
    title: 'بالابر کارگاهی',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'ساخت و نصب بالابر با سکوی مقاوم و نرده محافظ برای کارگاه و انبار.',
    src: '/assets/aistudio/work3_58679c03.jpg',
  },
  {
    id: 'work-4',
    code: 'EL-04',
    title: 'مجموعه فلکه، ریل و سیستم حرکت بالابر',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'اجرای دقیق ریل‌های هدایت، فلکه و سیم‌بکسل در سازه فلزی بالابر.',
    src: '/assets/aistudio/work4_0949d42f.jpg',
  },
  {
    id: 'work-5',
    code: 'EL-05',
    title: 'بالابر پالت‌بر انباری دو ستونه',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'بالابر صنعتی جهت انتقال پالت و بار بین طبقات کارگاه و انبار.',
    src: '/assets/aistudio/work5_98a095fd.jpg',
  },
  {
    id: 'work-6',
    code: 'EL-06',
    title: 'بالابر خانگی در پاگرد منازل فاقد آسانسور',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'نصب بالابر آسانسوری کنار راهپله منازل فاقد آسانسور با درب تمام‌قد ایمن.',
    src: '/assets/aistudio/work6_e3908c93.jpg',
  },
  {
    id: 'work-7',
    code: 'EL-07',
    title: 'بالابر فروشگاهی در کنار پله شیشه‌ای',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'بالابر تجاری کم‌جا نصب‌شده کنار پله گرد و پارتیشن شیشه‌ای فروشگاه.',
    src: '/assets/aistudio/work7_f29f1314.jpg',
  },
  {
    id: 'work-8',
    code: 'EL-08',
    title: 'درب لولایی و کابین کامپوزیت بالابر تجاری',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'اجرای قاب و درب ایمن آسانسوری با کابین ورق کامپوزیت در مرحله تحویل.',
    src: '/assets/aistudio/work8_1d0337eb.jpg',
  },
  {
    id: 'work-10',
    code: 'EL-10',
    title: 'بالابر داخلی مغازه با کلید فرمان دیواری',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'اجرای بالابر کم‌جا کنار پله مدرن فروشگاه برای جابه‌جایی سریع کالا.',
    src: '/assets/aistudio/work10_ce853888.jpg',
  },
  {
    id: 'work-11',
    code: 'EL-11',
    title: 'نصب ریل‌های هدایت بالابر در سوله صنعتی',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'اجرای ریل‌کشی دقیق بالابر کارگاهی بین دو طبقه در فضای سوله آجری.',
    src: '/assets/aistudio/work11_8cc10db4.jpg',
  },
  {
    id: 'work-12',
    code: 'EL-12',
    title: 'ریل، تسمه و میکروسوئیچ چاهک بالابر داخلی',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'آماده‌سازی مسیر حرکت، میکروسوئیچ‌های ایمنی و تسمه کششی بالابر خانگی.',
    src: '/assets/aistudio/work12_4eae500d.jpg',
  },
  {
    id: 'work-15',
    code: 'EL-15',
    title: 'موتور گیربکس و درام سیم‌بکسل سنگین پشت‌بام',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'نصب موتور گیربکس قدرتمند با درام دوطرفه سیم‌بکسل در بالای چاهک.',
    src: '/assets/aistudio/work15_2f441ed5.JPG',
  },
  {
    id: 'work-16',
    code: 'EL-16',
    title: 'نصب بالابر داخلی منزل دوبلکس',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'اجرای کامل سازه، موتور گیربکس سقفی و کابین چوبی هماهنگ با فضای نشیمن.',
    src: '/assets/aistudio/work16_19218270.JPG',
  },
  {
    id: 'work-17',
    code: 'EL-17',
    title: 'درب اتوماتیک و قفل آسانسوری',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'نصب سردرب و سیستم قفل ایمنی تلسکوپی استاندارد برای بالابر مسکونی.',
    src: '/assets/aistudio/work17_f56b54c4.JPG',
  },
  {
    id: 'work-19',
    code: 'EL-19',
    title: 'کابین بالابر با شاسی فلزی و دیواره پلی‌کربنات',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'ساخت شاسی و کابین مستحکم با پوشش ورق محافظ برای کاربری تجاری و کارگاهی.',
    src: '/assets/aistudio/work19_dbb24fc4.jpg',
  },
  {
    id: 'work-21',
    code: 'EL-21',
    title: 'دریچه و چاهک بالابر بین طبقات مسکونی',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'برش دقیق سقف، ریل‌کشی و نصب درب محافظ چاهک در واحد مسکونی.',
    src: '/assets/aistudio/work21_7c784542.jpg',
  },
  {
    id: 'work-22',
    code: 'EL-22',
    title: 'بالابر مخفی داخل کمد منازل بدون آسانسور',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'طراحی هوشمندانه چاهک بالابر درون فضای کمد بدون برهم‌زدن دکوراسیون منزل.',
    src: '/assets/aistudio/work22_64ce8e9d.jpg',
  },
  {
    id: 'work-23',
    code: 'EL-23',
    title: 'اسکلت فلزی بالابر بیرونی چندطبقه',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'ساخت و نصب دکل و اسکلت فلزی بالابر در نمای بیرونی ساختمان تجاری.',
    src: '/assets/aistudio/work23_6283459e.jpg',
  },
  {
    id: 'work-24',
    code: 'EL-24',
    title: 'سازه داخلی چاهک پوشیده با ورق پلی‌کربنات',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'اجرای تمیز و شاقول اسکلت و کاور پلی‌کربنات برای نورگیری طبیعی چاهک.',
    src: '/assets/aistudio/work24_2c68085f.jpg',
  },
  {
    id: 'work-25',
    code: 'EL-25',
    title: 'نمای بالا به پایین چاهک و مسیر سیم‌بکسل‌ها',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'کنترل دقیق شاقول‌بودن ریل‌ها و حرکت روان کابین در مسیر چندطبقه.',
    src: '/assets/aistudio/work25_b1ddd262.jpg',
  },
  {
    id: 'work-27',
    code: 'EL-27',
    title: 'تابلو فرمان و اینورتر HTEK بالابر',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'سیم‌کشی منظم تابلو برق با درایو اینورتر و برد کنترل هوشمند طبقات.',
    src: '/assets/aistudio/work27_10bf6d67.jpg',
  },
  {
    id: 'work-28',
    code: 'EL-28',
    title: 'اسکلت فلزی بالابر بیرونی پیش از کاورینگ',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'نصب ستون‌ها و مهاربندی کامل سازه فلزی بالابر در مجاورت دیوار ساختمان.',
    src: '/assets/aistudio/work28_634c1f73.jpg',
  },
  {
    id: 'work-29',
    code: 'EL-29',
    title: 'موتور گیربکس سقفی کم‌جا با درام سیم‌بکسل',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'نصب موتور گیربکس صنعتی بالای چاهک بدون نیاز به اتاقک موتورخانه جداگانه.',
    src: '/assets/aistudio/work29_0b782d20.jpg',
  },
  {
    id: 'work-30',
    code: 'EL-30',
    title: 'مجموعه چهار فلکه و هرزگرد بالای چاهک',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'اجرای شاسی سنگین و چهار فلکه فولادی هدایت سیم‌بکسل در ارتفاع.',
    src: '/assets/aistudio/work30_b4477ea1.jpg',
  },
  {
    id: 'work-31',
    code: 'EL-31',
    title: 'درب لولایی آسانسوری و کابین آلومینیومی',
    category: 'elevator',
    subCategory: 'residential-panoramic',
    subCategoryLabel: 'مسکونی',
    description: 'نصب درب استاندارد طبقات با پنجره دید و کابین کامپوزیت آلومینیومی.',
    src: '/assets/aistudio/work31_3bc17852.jpg',
  },
  {
    id: 'work-32',
    code: 'EL-32',
    title: 'کابین باربر کارگاهی با توری محافظ',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'ساخت کابین مستحکم با رنگ صنعتی و حفاظ مشبک برای جابه‌جایی بار.',
    src: '/assets/aistudio/work32_a711b957.jpg',
  },
  {
    id: 'work-33',
    code: 'EL-33',
    title: 'کابین باربر معلق با سیم‌بکسل دوبل ایمن',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'اجرای کابین باربر صنعتی با ریل‌های جانبی و سیم‌بکسل دوبل ایمن.',
    src: '/assets/aistudio/work33_77114363.jpg',
  },
  {
    id: 'work-34',
    code: 'EL-34',
    title: 'بالابر کارگاهی نمای ساختمان چندطبقه',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'نصب بالابر مصالح‌بر و باربر بلندمرتبه در پروژه ساختمانی اسکلت فلزی.',
    src: '/assets/aistudio/work34_88caa8ff.jpg',
  },
  {
    id: 'work-35',
    code: 'EL-35',
    title: 'کابین فلزی باربر کارگاهی در اسکلت ساختمانی',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'ساخت و نصب کابین مقاوم باربر با ورق موج‌دار برای پروژه‌های عمرانی.',
    src: '/assets/aistudio/work35_9674af60.jpg',
  },
  {
    id: 'work-37',
    code: 'EL-37',
    title: 'تابلو برق درایودار با کنتاکتور و رله حفاظتی',
    category: 'elevator',
    subCategory: 'control-mechanics',
    subCategoryLabel: 'تابلو برق',
    description: 'ساخت تابلو فرمان مجهز به رله کنترل فاز، کنتاکتور و اینورتر LS.',
    src: '/assets/aistudio/work37_e7b84e66.jpg',
  },
  {
    id: 'work-42',
    code: 'EL-42',
    title: 'چاهک پوشیده با کاور دودی در نمای بیرونی',
    category: 'elevator',
    subCategory: 'industrial-cargo',
    subCategoryLabel: 'صنعتی و کارگاهی',
    description: 'کاورینگ کامل چاهک بالابر در نمای بیرونی ساختمان با سازه مقاوم در برابر هوا.',
    src: '/assets/aistudio/work42_4e83a790.jpg',
  },

  // --- Remaining Wood & MDF Interior Decoration Projects ---
  {
    id: 'wood-3',
    code: 'WD-03',
    title: 'اجرای سقف تیرچوبی و کتابخانه توکار نشیمن',
    category: 'wood',
    subCategory: 'ceiling-lighting',
    subCategoryLabel: 'سقف چوبی و نورپردازی',
    description: 'ساخت سقف شیب‌دار چوبی کلاسیک با هماهنگی کامل با دیوارپوش و قاب‌بندی درها.',
    src: '/assets/aistudio/wood3_e17720de.JPG',
  },
  {
    id: 'wood-4',
    code: 'WD-04',
    title: 'سقف چوبی راهرو با نورپردازی مخفی و قاب درها',
    category: 'wood',
    subCategory: 'ceiling-lighting',
    subCategoryLabel: 'سقف چوبی و نورپردازی',
    description: 'بازسازی کامل سقف و دیوارهای راهرو با پنل‌های چوبی و نورپردازی گرم.',
    src: '/assets/aistudio/wood4_89362bb6.JPG',
  },
  {
    id: 'wood-5',
    code: 'WD-05',
    title: 'دیوارپوش چوبی مرتفع و حاشیه دکوراتیو کلاسیک',
    category: 'wood',
    subCategory: 'ceiling-lighting',
    subCategoryLabel: 'سقف چوبی و نورپردازی',
    description: 'اجرای دیوارپوش چوبی، قاب سقف نورگیر و نوار دکوراتیو کلاسیک در ورودی.',
    src: '/assets/aistudio/wood5_b9e52e57.JPG',
  },
  {
    id: 'wood-8',
    code: 'WD-08',
    title: 'اتصالات چوبی سقف و سازه دکوراتیو',
    category: 'wood',
    subCategory: 'ceiling-lighting',
    subCategoryLabel: 'سقف چوبی و نورپردازی',
    description: 'جزئیات ظریف فارسی‌بری، بادبندهای چوبی و پوشش کامل سقف و دیوار.',
    src: '/assets/aistudio/wood8_5a913287.JPG',
  },
  {
    id: 'wood-2',
    code: 'WD-02',
    title: 'سایبان و سقف چوبی ایوان با پایه‌های دکوراتیو',
    category: 'wood',
    subCategory: 'ceiling-lighting',
    subCategoryLabel: 'سقف چوبی و نورپردازی',
    description: 'طراحی و اجرای سقف تراس با دستک‌های چوبی و نورپردازی یکپارچه.',
    src: '/assets/aistudio/wood2_3f205760.JPG',
  },
  {
    id: 'wood-10',
    code: 'WD-10',
    title: 'کابینت دیواری ریلی MDF طرح چوب گردو',
    category: 'wood',
    subCategory: 'cabinet-mdf',
    subCategoryLabel: 'کابینت و کمد MDF',
    description: 'ساخت و نصب کابینت دیواری با درب‌های ریلی روان و یراق‌آلات استیل.',
    src: '/assets/aistudio/wood10_c60e5f18.jpg',
  },
  {
    id: 'wood-11',
    code: 'WD-11',
    title: 'جزئیات ریل و طبقه‌بندی داخلی کمد MDF',
    category: 'wood',
    subCategory: 'cabinet-mdf',
    subCategoryLabel: 'کابینت و کمد MDF',
    description: 'اجرای دقیق قفسه‌بندی داخلی، ریل آلومینیومی و دستگیره توکار استیل.',
    src: '/assets/aistudio/wood11_614938c6.jpg',
  },
  {
    id: 'wood-12',
    code: 'WD-12',
    title: 'کابینت زیرسینک و آبچکان MDF سفارشی',
    category: 'wood',
    subCategory: 'cabinet-mdf',
    subCategoryLabel: 'کابینت و کمد MDF',
    description: 'ساخت کابینت زمینی و دیواری آشپزخانه با درب ریلی کم‌جا و طرح چوب طبیعی.',
    src: '/assets/aistudio/wood12_d686131d.jpg',
  },
];
