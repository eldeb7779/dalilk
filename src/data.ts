import {
  Stethoscope, ShoppingCart, Wind, Landmark, Ambulance, Car, Wrench, Flame,
  Scissors, Sparkles, Shirt, Gift, Briefcase, Utensils, Droplets, Hospital,
  Scale, Store, Music, Hammer, Tv, Pill, Bike, HardHat, Leaf, HeartHandshake,
  Truck, BookOpen, Dumbbell, Ruler, Sofa, MoreHorizontal, Navigation
} from 'lucide-react';

export const categories = [
  { id: 1, name: 'دكتور', icon: Stethoscope, color: 'bg-blue-100 text-blue-600' },
  { id: 2, name: 'بقالة', icon: ShoppingCart, color: 'bg-green-100 text-green-600' },
  { id: 3, name: 'تكييف', icon: Wind, color: 'bg-cyan-100 text-cyan-600' },
  { id: 4, name: 'خدمات حكومية', icon: Landmark, color: 'bg-gray-100 text-gray-600' },
  { id: 5, name: 'إسعاف', icon: Ambulance, color: 'bg-red-100 text-red-600' },
  { id: 6, name: 'سيارة أجرة', icon: Car, color: 'bg-yellow-100 text-yellow-600' },
  { id: 7, name: 'فني', icon: Wrench, color: 'bg-orange-100 text-orange-600' },
  { id: 8, name: 'أنابيب الغاز', icon: Flame, color: 'bg-orange-100 text-orange-600' },
  { id: 9, name: 'هاند ميد', icon: Scissors, color: 'bg-pink-100 text-pink-600' },
  { id: 10, name: 'مكياج', icon: Sparkles, color: 'bg-fuchsia-100 text-fuchsia-600' },
  { id: 11, name: 'ملابس', icon: Shirt, color: 'bg-indigo-100 text-indigo-600' },
  { id: 12, name: 'مكتبات وهدايا', icon: Gift, color: 'bg-rose-100 text-rose-600' },
  { id: 14, name: 'مطاعم وكافتيريات', icon: Utensils, color: 'bg-orange-100 text-orange-600' },
  { id: 15, name: 'مغسلة سيارات وسجاد', icon: Droplets, color: 'bg-blue-100 text-blue-600' },
  { id: 16, name: 'مستشفيات', icon: Hospital, color: 'bg-red-100 text-red-600' },
  { id: 17, name: 'محامين', icon: Scale, color: 'bg-stone-100 text-stone-600' },
  { id: 18, name: 'محلات تجارية', icon: Store, color: 'bg-emerald-100 text-emerald-600' },
  { id: 19, name: 'قاعات أفراح', icon: Music, color: 'bg-purple-100 text-purple-600' },
  { id: 20, name: 'عمال نقل وتكسير', icon: Hammer, color: 'bg-amber-100 text-amber-600' },
  { id: 21, name: 'فني أجهزة منزلية', icon: Tv, color: 'bg-teal-100 text-teal-600' },
  { id: 22, name: 'صيدليات', icon: Pill, color: 'bg-emerald-100 text-emerald-600' },
  { id: 23, name: 'دليفري وتوصيل', icon: Bike, color: 'bg-yellow-100 text-yellow-600' },
  { id: 24, name: 'صنايعية بناء وتشطيب', icon: HardHat, color: 'bg-yellow-100 text-yellow-600' },
  { id: 25, name: 'خدمات زراعية وبيطرية', icon: Leaf, color: 'bg-green-100 text-green-600' },
  { id: 26, name: 'جمعيات خيرية', icon: HeartHandshake, color: 'bg-rose-100 text-rose-600' },
  { id: 27, name: 'توكتوك', icon: Navigation, color: 'bg-orange-100 text-orange-600' },
  { id: 28, name: 'تروسيكل نقل', icon: Truck, color: 'bg-blue-100 text-blue-600' },
  { id: 29, name: 'تحفيظ قرآن', icon: BookOpen, color: 'bg-emerald-100 text-emerald-600' },
  { id: 30, name: 'ألعاب رياضية', icon: Dumbbell, color: 'bg-slate-100 text-slate-600' },
  { id: 31, name: 'أعمال هندسية', icon: Ruler, color: 'bg-indigo-100 text-indigo-600' },
  { id: 32, name: 'نقل عفش', icon: Sofa, color: 'bg-amber-100 text-amber-600' },
  { id: 33, name: 'خدمات أخرى', icon: MoreHorizontal, color: 'bg-gray-100 text-gray-600' },
];

export const providers = [
  {
    id: 1,
    name: 'أحمد محمد',
    service: 'فني تكييف وتبريد',
    rating: 4.8,
    reviewsCount: 124,
    usersCount: 350,
    image: 'https://picsum.photos/seed/ahmed/200/200',
    isFavorite: true,
    category: 'تكييف',
    phone: '01012345678',
    address: 'شارع الجمهورية، المنصورة',
    workingHours: '9 ص - 10 م',
    description: 'صيانة جميع أنواع التكييفات، شحن فريون، تنظيف فلاتر، وتأسيس مواسير النحاس.',
    gallery: [
      { image: 'https://picsum.photos/seed/ac1/400/300', description: 'صيانة تكييف سبليت' },
      { image: 'https://picsum.photos/seed/ac2/400/300', description: 'تغيير فريون' },
      { image: 'https://picsum.photos/seed/ac3/400/300', description: 'تأسيس مواسير نحاس' },
    ]
  },
  {
    id: 2,
    name: 'د. سارة علي',
    service: 'طبيبة أطفال',
    rating: 4.9,
    reviewsCount: 89,
    usersCount: 500,
    image: 'https://picsum.photos/seed/sara/200/200',
    isFavorite: false,
    category: 'دكتور',
    description: 'أخصائية طب الأطفال وحديثي الولادة. متابعة نمو، تطعيمات، وعلاج حساسية الصدر.',
    gallery: [
      { image: 'https://picsum.photos/seed/clinic1/400/300', description: 'غرفة الكشف' },
      { image: 'https://picsum.photos/seed/clinic2/400/300', description: 'منطقة انتظار الأطفال' },
    ]
  },
  {
    id: 3,
    name: 'سوبر ماركت الأمل',
    service: 'مواد غذائية وبقالة',
    rating: 4.5,
    reviewsCount: 210,
    usersCount: 1200,
    image: 'https://picsum.photos/seed/market/200/200',
    isFavorite: false,
    category: 'بقالة',
    description: 'جميع أنواع البقالة والمنظفات والجبن الطازجة. توصيل مجاني داخل المنطقة.',
    gallery: [
      { image: 'https://picsum.photos/seed/market1/400/300', description: 'قسم الجبن الطازجة' },
      { image: 'https://picsum.photos/seed/market2/400/300', description: 'قسم المنظفات' },
    ]
  },
  {
    id: 4,
    name: 'شركة النور لنقل العفش',
    service: 'نقل عفش وتغليف',
    rating: 4.7,
    reviewsCount: 150,
    usersCount: 800,
    image: 'https://picsum.photos/seed/moving/200/200',
    isFavorite: false,
    category: 'نقل عفش',
    description: 'نقل العفش بأمان تام مع التغليف والفك والتركيب بواسطة عمالة مدربة.',
    gallery: [
      { image: 'https://picsum.photos/seed/move1/400/300', description: 'سيارة النقل' },
      { image: 'https://picsum.photos/seed/move2/400/300', description: 'تغليف العفش' },
    ]
  }
];

export const offers = [
  {
    id: 1,
    providerId: 3,
    title: 'خصم 20% على منتجات الألبان',
    description: 'بمناسبة شهر رمضان، خصم 20% على جميع منتجات الألبان والجبن.',
    image: 'https://picsum.photos/seed/offer1/400/200',
    validUntil: 'صالح حتى 30 أبريل',
    providerName: 'سوبر ماركت الأمل'
  },
  {
    id: 2,
    providerId: 1,
    title: 'فحص تكييف مجاني',
    description: 'احصل على فحص مجاني للتكييف عند طلب خدمة غسيل وتنظيف.',
    image: 'https://picsum.photos/seed/offer2/400/200',
    validUntil: 'صالح لمدة أسبوعين',
    providerName: 'أحمد محمد'
  },
  {
    id: 3,
    providerId: 4,
    title: 'تغليف مجاني للعفش',
    description: 'تغليف مجاني بالكامل عند طلب نقل العفش لأكثر من 3 غرف.',
    image: 'https://picsum.photos/seed/offer3/400/200',
    validUntil: 'صالح لنهاية الشهر',
    providerName: 'شركة النور لنقل العفش'
  }
];
