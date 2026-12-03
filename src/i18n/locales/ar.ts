// Brand, navigation, layout and footer texts are real. home and slider are draft
// real text from confirmed facts, approved by the user as drafts but not yet by the
// school (LR-06), as are the root (`/`) texts. mock is temporary content (alt texts
// of the stock photos). Other page texts (contact, notFound) are POC test text, not
// school content.
import type { LocaleResource } from '../resource-type.ts'
import type { fr } from './fr.ts'

export const ar: LocaleResource<typeof fr, 'ar'> = {
  languageName: 'العربية',
  brand: { name: 'مدرسة النور الابتدائية الخاصة' },
  nav: { label: 'التنقل الرئيسي', home: 'الرئيسية', contact: 'اتصل بنا' },
  languageSwitcher: { label: 'اختيار اللغة' },
  layout: { skipToContent: 'الانتقال إلى المحتوى' },
  mobileNav: {
    open: 'فتح القائمة',
    close: 'إغلاق القائمة',
    title: 'القائمة',
  },
  footer: {
    navLabel: 'روابط أسفل الصفحة',
    navHeading: 'التنقل',
    contactHeading: 'اتصل بنا',
    address: 'العنوان',
    mobile: 'الهاتف الجوال',
    email: 'البريد الإلكتروني',
    copyright: '© {{year}} {{name}}. جميع الحقوق محفوظة.',
  },
  loading: 'جار التحميل…',
  root: {
    title: 'مدرسة النور الابتدائية الخاصة: الموقع بالفرنسية والعربية',
    description:
      'موقع مدرسة النور الابتدائية الخاصة، مدرسة ابتدائية خاصة في بنزرت، بالفرنسية والعربية.',
    line: 'الموقع متوفر بالفرنسية والعربية.',
  },
  home: {
    title: 'مدرسة النور الابتدائية الخاصة، مدرسة ابتدائية خاصة في بنزرت',
    description:
      'مدرسة النور الابتدائية الخاصة في بنزرت (تونس): مدرسة ابتدائية خاصة من السنة الأولى إلى السنة السادسة، التعليم والحياة المدرسية وأكاديمية كرة القدم والاتصال.',
    heading: 'مدرسة النور الابتدائية الخاصة في بنزرت',
    subtitle: 'مدرسة ابتدائية خاصة من السنة الأولى إلى السنة السادسة.',
    provisionalImages: 'صور توضيحية مؤقتة: لا تُظهر المدرسة ولا تلاميذها.',
    more: 'اقرأ المزيد',
    soon: 'قريباً',
    quickLinks: {
      label: 'روابط سريعة',
      admission: 'التسجيل',
      menu: 'قائمة وجبات الأسبوع',
      contact: 'اتصل بنا',
    },
    overview: {
      school: {
        heading: 'المدرسة',
        text: 'مدرسة ابتدائية خاصة في بنزرت، من السنة الأولى إلى السنة السادسة.',
      },
      learning: {
        heading: 'التعليم',
        text: 'العربية والفرنسية والإنجليزية والرياضيات وبقية مواد البرنامج الابتدائي التونسي.',
      },
      schoolLife: {
        heading: 'الحياة المدرسية',
        text: 'تُنظَّم للتلاميذ أنشطة رياضية، كما تُقام احتفالات نهاية السنة ومناسبات خاصة.',
      },
    },
    highlights: {
      football: {
        heading: 'أكاديمية كرة القدم',
        text: 'للمدرسة أكاديمية لكرة القدم: مدربون وحصص تدريب وتجهيزات ومنافسات مع أكاديميات ومدارس أخرى.',
      },
      menu: {
        heading: 'قائمة وجبات الأسبوع',
        text: 'تُنشر قوائم وجبات الأسبوع وتتغير بانتظام.',
        pending: 'ستتوفر قائمة وجبات الأسبوع هنا قريباً.',
      },
    },
    contactCta: {
      heading: 'الاتصال والتسجيل',
      text: 'لأي سؤال، بما في ذلك التسجيل، تواصلوا مع المدرسة.',
      button: 'تواصلوا مع المدرسة',
    },
  },
  slider: {
    label: 'صور توضيحية',
    roleCarousel: 'عرض شرائح',
    roleSlide: 'شريحة',
    slide: 'الصورة {{index}} من {{total}}',
    previous: 'الصورة السابقة',
    next: 'الصورة التالية',
    pause: 'إيقاف التمرير التلقائي للصور مؤقتاً',
    play: 'تشغيل التمرير التلقائي للصور',
    goTo: 'عرض الصورة {{index}}',
  },
  mock: {
    homeSlides: {
      window:
        'صورة توضيحية: أطفال بالزي المدرسي ينظرون من نافذة كبيرة، ويظهرون من الخلف.',
      corridor:
        'صورة توضيحية: تلميذات يحملن حقائب الظهر يمشين في ممر المدرسة ويظهرن من الخلف.',
      hallway: 'صورة توضيحية: تلاميذ يمشون في ممر مضيء ويظهرون من الخلف.',
      desk: 'صورة توضيحية: تلاميذ يكتبون في دفاترهم على طاولة.',
      football:
        'صورة توضيحية: أطفال يركضون في ملعب كرة قدم، ويظهرون من خلف الشبكة.',
    },
  },
  contact: {
    title: 'تجربة: صفحة الاتصال بالعربية',
    description: 'وصف صفحة الاتصال التجريبية بالعربية.',
    heading: 'صفحة اتصال تجريبية',
    body: 'لا توجد بيانات اتصال حقيقية في هذه الصفحة.',
  },
  notFound: {
    title: 'تجربة: الصفحة غير موجودة',
    description: 'الصفحة المطلوبة غير موجودة.',
    heading: 'الصفحة غير موجودة',
    back: 'العودة إلى الرئيسية',
  },
  error: { heading: 'حدث خطأ' },
}
