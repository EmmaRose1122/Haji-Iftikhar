import type {
  ImpactStat,
  MediaGalleryItem,
  ProfileSettings,
  ProjectCategory,
  WaterMajorProject,
  WaterVillage,
  WelfareProject,
} from '@/types/portfolio';

export const PROJECT_CATEGORY_META: Record<
  ProjectCategory,
  { labelUr: string; labelEn: string }
> = {
  religious: { labelUr: 'دینی خدمات', labelEn: 'Religious Services' },
  education: { labelUr: 'تعلیم و ہنر', labelEn: 'Education & Skills' },
  water: { labelUr: 'صاف پانی و سولر', labelEn: 'Water & Solar' },
  welfare: { labelUr: 'کفالت و روزگار', labelEn: 'Welfare & Employment' },
  institutions: { labelUr: 'ادارے و جیل فلاح', labelEn: 'Institutions & Jail Welfare' },
};

export const PROJECT_FILTER_TABS: Array<{ id: 'all' | ProjectCategory; labelUr: string }> = [
  { id: 'all', labelUr: 'سب منصوبے' },
  { id: 'religious', labelUr: 'دینی خدمات' },
  { id: 'education', labelUr: 'تعلیم و ہنر' },
  { id: 'water', labelUr: 'صاف پانی و سولر' },
  { id: 'welfare', labelUr: 'کفالت و روزگار' },
  { id: 'institutions', labelUr: 'ادارے و جیل فلاح' },
];

export const INITIAL_PROFILE: ProfileSettings = {
  id: 'default-profile',
  full_name: 'حاجی افتخار حسین باؤ',
  subtitle: 'ڈائریکٹر اسپائر کالج ڈجکوٹ',
  badge_text: 'خدمتِ انسانیت کا مثالی مشن',
  tagline:
    'تعلیم، صاف پانی، باعزت روزگار اور خاموش فلاحِ عامہ کے ذریعے ڈجکوٹ اور گردونواح کے دیہات میں امید، وقار اور خوشحالی کی شمع روشن کرنے کا عزم۔',
  bio_heading: 'خاموش خدمت، پائیدار اثرات اور ڈجکوٹ سے والہانہ وابستگی',
  bio_body:
    'حاجی افتخار حسین باؤ ڈجکوٹ اور ملحقہ دیہات کی ایک باوقار، تعلیمی اور فلاحی شخصیت ہیں جنہوں نے اپنی زندگی کو بے لوث خدمتِ خلق اور فروغِ تعلیم کے لیے وقف کر رکھا ہے۔ بطور ڈائریکٹر اسپائر کالج ڈجکوٹ، وہ نوجوان نسل کو معیاری تعلیم اور فنی ہنر سے آراستہ کرنے کے ساتھ ساتھ سیکڑوں مستحق گھرانوں کی خاموش کفالت، دینی مراکز کی تعمیر، دیہات میں صاف پانی اور سولر ٹیوب ویلز کے جال، اور بے بس شہریوں کی داد رسی میں ہمہ وقت پیش پیش رہتے ہیں۔',
  bio_highlight:
    'ان کی فلاحی خدمات کا محور نمائش نہیں بلکہ مستحقین کی عزتِ نفس کا تحفظ اور ایسے مستقل منصوبوں کی بنیاد رکھنا ہے جن سے نسلیں فیض یاب ہوں۔',
  profile_image_url: '/assets/aistudio/FB_IMG_1795796027260_7dc4489d.jpg',
  about_image_url: '/images/aspire-college.jpg',
};

export const INITIAL_IMPACT_STATS: ImpactStat[] = [
  {
    id: 'stat-umrah',
    value: 500,
    suffix: '+',
    label: 'عمرہ زائرین (مکمل اخراجات)',
    detail: 'سعادتِ عمرہ کے مکمل انتظامات',
  },
  {
    id: 'stat-students',
    value: 1000,
    suffix: '+',
    label: 'اسپائر کالج طلباء و اسکالرشپس',
    detail: 'معیاری تعلیم اور 100+ تعلیمی وظائف',
  },
  {
    id: 'stat-ration',
    value: 550,
    suffix: '+',
    label: 'گھروں میں ماہانہ راشن کارڈ',
    detail: 'عزتِ نفس کے ساتھ باقاعدہ کفالت',
  },
  {
    id: 'stat-iftar',
    value: 1000,
    suffix: '+',
    label: 'روزانہ رمضان افطاری (یکم تا 30 رمضان)',
    detail: 'ڈیرہ پر وسیع دسترخوان اور عیدی',
  },
  {
    id: 'stat-solar',
    value: 11,
    suffix: '+',
    label: 'دیہات میں سولر ٹیوب ویلز',
    detail: 'پختہ کمرے، کھالے اور فلٹریشن پلانٹس',
  },
  {
    id: 'stat-marriages',
    value: 100,
    suffix: '+',
    label: 'مستحق بچیوں کی شادیوں کے پیکجز',
    detail: 'مکمل گھریلو سامان اور مالی تعاون',
  },
];

export const INITIAL_PROJECTS: WelfareProject[] = [
  // دینی خدمات (Religious)
  {
    id: 'proj-rel-1',
    title: '500 افراد کے لیے مکمل اخراجات کے ساتھ عمرہ ٹکٹس',
    description: 'محفل کے ذریعے 500 افراد کو مکمل اخراجات کے ساتھ عمرہ کے ٹکٹ۔',
    category: 'religious',
    metric: '500 زائرین',
    location: 'ڈجکوٹ و گردونواح',
    featured: true,
    sort_order: 1,
  },
  {
    id: 'proj-rel-2',
    title: 'تھانہ ڈجکوٹ میں 1000 نمازیوں کی کشادہ جامع مسجد',
    description:
      'تھانہ ڈجکوٹ میں کروڑوں روپے کی لاگت سے 1000 نمازیوں کی گنجائش والی کشادہ مسجد اور عملے کے لیے 10 واش رومز کی تعمیر۔',
    category: 'religious',
    metric: '1000 نمازی',
    location: 'تھانہ ڈجکوٹ',
    featured: true,
    sort_order: 2,
  },

  // تعلیم و ہنر (Education & Skills)
  {
    id: 'proj-edu-1',
    title: 'اسپائر کالج ڈجکوٹ اور تعلیمی اسکالرشپس',
    description:
      'اسپائر کالج ڈجکوٹ: 1000 سے زائد طلباء کو معیاری تعلیم اور 100 سے زائد اسکالرشپس۔',
    category: 'education',
    metric: '1000+ طلباء',
    location: 'ڈجکوٹ',
    featured: true,
    sort_order: 3,
  },
  {
    id: 'proj-edu-2',
    title: 'ہنر مند نوجوان پروگرام اور لیپ ٹاپ انعامات',
    description: 'ہنر مند پروگرام: 400 سے زائد بچوں کو ٹریننگ اور 6 لیپ ٹاپ بطور انعام۔',
    category: 'education',
    metric: '400+ تربیت یافتہ',
    location: 'ڈجکوٹ',
    featured: false,
    sort_order: 4,
  },
  {
    id: 'proj-edu-3',
    title: 'گورنمنٹ ہائیر سیکنڈری سکول ڈجکوٹ کی تعمیرِ نو',
    description:
      'گورنمنٹ ہائیر سیکنڈری سکول ڈجکوٹ کے خستہ حال سیکنڈری حصے کی تعمیرِ نو، نئی لیب اور کمرے۔',
    category: 'education',
    metric: 'نئی لیب و کمرے',
    location: 'ڈجکوٹ',
    featured: false,
    sort_order: 5,
  },
  {
    id: 'proj-edu-4',
    title: '258 لمبا پنڈ ہائی سکول میں جدید لیب',
    description: '258 لمبا پنڈ ہائی سکول میں جدید لیب کی تعمیر۔',
    category: 'education',
    metric: 'جدید لیب',
    location: '258 لمبا پنڈ',
    featured: false,
    sort_order: 6,
  },
  {
    id: 'proj-edu-5',
    title: 'بوائز سکول میں سولر سسٹم اور گرلز سکول میں واٹر کولر',
    description:
      'گورنمنٹ ہائیر سیکنڈری سکول بوائز میں سولر سسٹم اور گرلز سکول میں جدید واٹر کولر کی تنصیب۔',
    category: 'education',
    metric: 'سولر و کولر',
    location: 'ڈجکوٹ',
    featured: false,
    sort_order: 7,
  },
  {
    id: 'proj-edu-6',
    title: '257 جہانگیر خورد ہائی سکول واٹر فلٹریشن پلانٹ',
    description: '257 جہانگیر خورد گورنمنٹ ہائی سکول میں واٹر فلٹریشن پلانٹ۔',
    category: 'education',
    metric: 'صاف پانی',
    location: '257 جہانگیر خورد',
    featured: false,
    sort_order: 8,
  },
  {
    id: 'proj-edu-7',
    title: '264 ٹبہ ناگ سکول کے نئے کمرے اور واٹر موٹر',
    description: '264 ٹبہ ناگ میں واٹر سپلائی موٹر اور سکول کے نئے کمروں کی تعمیر۔',
    category: 'education',
    metric: 'نئے کمرے و موٹر',
    location: '264 ٹبہ ناگ',
    featured: false,
    sort_order: 9,
  },

  // صاف پانی و سولر (Water & Solar)
  {
    id: 'proj-wat-1',
    title: '265 ناگ کلاں واٹر فلٹریشن پلانٹ',
    description: '265 ناگ کلاں میں اہلِ علاقہ کے لیے جدید واٹر فلٹریشن پلانٹ کی تنصیب۔',
    category: 'water',
    metric: 'فلٹریشن پلانٹ',
    location: '265 ناگ کلاں',
    featured: true,
    sort_order: 10,
  },
  {
    id: 'proj-wat-2',
    title: '253 مذہبی والا واٹر سپلائی ٹرانسفارمر',
    description: '253 مذہبی والا میں بلا تعطل پانی کی فراہمی کے لیے واٹر سپلائی ٹرانسفارمر کی تنصیب۔',
    category: 'water',
    metric: 'ٹرانسفارمر',
    location: '253 مذہبی والا',
    featured: false,
    sort_order: 11,
  },
  {
    id: 'proj-wat-3',
    title: '277 سیتلاں بڑی سولر واٹر ٹربائن',
    description: '277 سیتلاں میں صاف پانی سپلائی کرنے والی بڑی سولر ٹربائن کا قیام۔',
    category: 'water',
    metric: 'بڑی سولر ٹربائن',
    location: '277 سیتلاں',
    featured: false,
    sort_order: 12,
  },
  {
    id: 'proj-wat-4',
    title: '11 دیہات میں سولر ٹیوب ویلز، پختہ کمرے اور کھالے',
    description:
      '11 ملحقہ دیہات (برکت ناگ، چھوٹی ناگ، جالندھر، 87 ج ب، 86 ج ب، 274 کالہ، 280 ر ب، 271 لہریاں، 281 ر ب ٹینڈا، 269 ر ب باراں اور 268 ر ب پیرہ شاہ چک) میں سولر ٹیوب ویلز، کمرے اور پختہ کھالوں کی تعمیر۔',
    category: 'water',
    metric: '11 دیہات',
    location: 'ڈجکوٹ و ملحقہ چکوک',
    featured: true,
    sort_order: 13,
  },

  // کفالت و روزگار (Welfare & Employment)
  {
    id: 'proj-wel-1',
    title: '550 مستحق گھرانوں کے لیے ماہانہ راشن کارڈ',
    description: '550 مستحق گھروں میں راشن کارڈ کے ذریعے ماہانہ راشن (ضرورتِ زندگی کی تمام اشیاء)۔',
    category: 'welfare',
    metric: '550 گھرانے',
    location: 'ڈجکوٹ و گردونواح',
    featured: true,
    sort_order: 14,
  },
  {
    id: 'proj-wel-2',
    title: '100 مزدوروں کے لیے ریڑھیاں اور نقد کاروباری امداد',
    description: '100 مزدوروں کو باعزت روزگار کے لیے ریڑھیاں اور فی کس 20 ہزار روپے نقد۔',
    category: 'welfare',
    metric: '100 ریڑھیاں + 20 ہزار',
    location: 'ڈجکوٹ',
    featured: false,
    sort_order: 15,
  },
  {
    id: 'proj-wel-3',
    title: 'ڈیرہ پر ہفتہ وار دسترخوان اور مالی معاونت',
    description: 'ڈیرہ پر ہر ہفتے 500 افراد کے کھانے کا انتظام، مستحقین کی نقد مالی امداد اور کام۔',
    category: 'welfare',
    metric: '500 افراد ہفتہ وار',
    location: 'ڈیرہ ڈجکوٹ',
    featured: false,
    sort_order: 16,
  },
  {
    id: 'proj-wel-4',
    title: '100 سے زائد مستحق بچیوں کی شادیوں کے پیکجز',
    description: '100 سے زائد مستحق بچیوں کی شادیوں کے مکمل پیکجز۔',
    category: 'welfare',
    metric: '100+ شادیاں',
    location: 'ڈجکوٹ و دیہات',
    featured: false,
    sort_order: 17,
  },
  {
    id: 'proj-wel-5',
    title: 'رمضان المبارک میں روزانہ افطاری اور عید پر عیدی',
    description:
      'رمضان المبارک میں یکم سے 30 رمضان تک روزانہ 1000 سے زائد افراد کی ڈیرہ پر افطاری اور عید الفطر پر عیدی کی تقسیم۔',
    category: 'welfare',
    metric: '1000+ روزانہ افطار',
    location: 'ڈیرہ ڈجکوٹ',
    featured: true,
    sort_order: 18,
  },

  // ادارے و جیل فلاح (Institutions & Police/Jail)
  {
    id: 'proj-ins-1',
    title: 'پنجاب پولیس شہید کانسٹیبل کی بچیوں کو دکان عطیہ',
    description:
      'سی پی او فیصل آباد تنویر حسین کے ذریعے پنجاب پولیس شہید کانسٹیبل کی بچیوں کو دکان عطیہ۔',
    category: 'institutions',
    metric: 'شہید فیملی کفالت',
    location: 'فیصل آباد',
    featured: true,
    sort_order: 19,
  },
  {
    id: 'proj-ins-2',
    title: 'تھانہ ڈجکوٹ کی گاڑیوں کی مرمت اور رینویشن',
    description: 'مختلف ایس ایچ اوز کے ذریعے تھانہ ڈجکوٹ کی گاڑیوں کی مرمت اور رینویشن۔',
    category: 'institutions',
    metric: 'ادارہ جاتی تعاون',
    location: 'تھانہ ڈجکوٹ',
    featured: false,
    sort_order: 20,
  },
  {
    id: 'proj-ins-3',
    title: 'سنٹرل جیل فیصل آباد میں کمبل اور قرآن پاک کی تقسیم',
    description:
      'سپرنٹنڈنٹ عبدالغفور انجم کے ذریعے سنٹرل جیل فیصل آباد میں 200 گرم کمبل، قرآن پاک اور دیگر سامان کی تقسیم۔',
    category: 'institutions',
    metric: '200 کمبل و قرآن پاک',
    location: 'سنٹرل جیل فیصل آباد',
    featured: false,
    sort_order: 21,
  },
  {
    id: 'proj-ins-4',
    title: 'نادار قیدیوں کے جرمانوں کی ادائیگی اور رہائی',
    description:
      'سنٹرل جیل میں جرمانوں کی وجہ سے قید بے بس قیدیوں کے لاکھوں روپے جرمانے ادا کر کے رہائی۔',
    category: 'institutions',
    metric: 'قیدیوں کی رہائی',
    location: 'سنٹرل جیل فیصل آباد',
    featured: true,
    sort_order: 22,
  },
];

export const WATER_MAJOR_PROJECTS: WaterMajorProject[] = [
  {
    id: 'water-major-1',
    code: '265',
    village: '265 ناگ کلاں',
    facility: 'واٹر فلٹریشن پلانٹ',
    summary: 'اہلِ دیہہ کو پینے کے صاف اور محفوظ پانی کی بلا تعطل فراہمی کے لیے جدید فلٹریشن پلانٹ۔',
  },
  {
    id: 'water-major-2',
    code: '253',
    village: '253 مذہبی والا',
    facility: 'واٹر سپلائی ٹرانسفارمر',
    summary: 'دیہاتی واٹر سپلائی نظام کو مستقل اور مستحکم بجلی فراہم کرنے کے لیے خصوصی ٹرانسفارمر۔',
  },
  {
    id: 'water-major-3',
    code: '277',
    village: '277 سیتلاں',
    facility: 'پانی سپلائی کرنے والی بڑی سولر ٹربائن',
    summary: 'شمسی توانائی سے چلنے والی ہائی کپیسٹی سولر ٹربائن جو پورے گاؤں کو پانی فراہم کرتی ہے۔',
  },
];

export const WATER_VILLAGES: WaterVillage[] = [
  { id: 1, name: '264 برکت ناگ', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
  { id: 2, name: '264 چھوٹی ناگ', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
  { id: 3, name: '267 جالندھر', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
  { id: 4, name: '87 ج ب', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
  { id: 5, name: '86 ج ب', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
  { id: 6, name: '274 کالہ', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
  { id: 7, name: '280 ر ب', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
  { id: 8, name: '271 لہریاں', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
  { id: 9, name: '281 ر ب ٹینڈا', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
  { id: 10, name: '269 ر ب باراں', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
  { id: 11, name: '268 ر ب پیرہ شاہ چک', scope: 'سولر ٹیوب ویل، پختہ کمرہ اور کھال' },
];

export const INITIAL_MEDIA_GALLERY: MediaGalleryItem[] = [
  {
    id: 'media-1',
    title: 'جامع مسجد تھانہ ڈجکوٹ',
    caption: '1000 نمازیوں کی گنجائش والی کشادہ مسجد اور جدید وضو خانے کی تعمیر',
    media_type: 'photo',
    media_url: '/images/mosque-dijkot.jpg',
    thumbnail_url: '/images/mosque-dijkot.jpg',
    category: 'religious',
  },
  {
    id: 'media-2',
    title: 'اسپائر کالج ڈجکوٹ کیمپس',
    caption: '1000 سے زائد طلباء کے لیے معیاری تعلیمی ماحول اور 100 سے زائد اسکالرشپس',
    media_type: 'photo',
    media_url: '/images/aspire-college.jpg',
    thumbnail_url: '/images/aspire-college.jpg',
    category: 'education',
  },
  {
    id: 'media-3',
    title: 'دیہات میں سولر ٹیوب ویل اور پختہ کھال',
    caption: '11 دیہات میں شمسی توانائی پر مبنی ٹیوب ویلز، پختہ کمرے اور صاف پانی کی فراہمی',
    media_type: 'photo',
    media_url: '/images/solar-tubewell.jpg',
    thumbnail_url: '/images/solar-tubewell.jpg',
    category: 'water',
  },
  {
    id: 'media-4',
    title: 'ڈیرہ پر رمضان المبارک کا وسیع افطار دسترخوان',
    caption: 'یکم تا 30 رمضان روزانہ 1000 سے زائد روزہ داروں کی پُروقار افطاری',
    media_type: 'photo',
    media_url: '/images/ramadan-iftar.jpg',
    thumbnail_url: '/images/ramadan-iftar.jpg',
    category: 'welfare',
  },
  {
    id: 'media-5',
    title: '550 گھرانوں کے لیے ماہانہ راشن پیکجز',
    caption: 'راشن کارڈ کے ذریعے ضرورتِ زندگی کی تمام اشیاء کی باعزت تقسیم',
    media_type: 'photo',
    media_url: '/images/ration-welfare.jpg',
    thumbnail_url: '/images/ration-welfare.jpg',
    category: 'welfare',
  },
  {
    id: 'media-6',
    title: 'فلاحی خدمات اور سولر نیٹ ورک کی ڈاکومنٹری جھلکی',
    caption: 'ڈجکوٹ اور ملحقہ 11 دیہات میں جاری فلاحی و تعلیمی منصوبوں کی ویڈیو رپورٹ (ایڈمن پینل سے YouTube یا MP4 لنک شامل کیا جا سکتا ہے)',
    media_type: 'video',
    media_url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    thumbnail_url: '/images/solar-tubewell.jpg',
    category: 'water',
  },
];
