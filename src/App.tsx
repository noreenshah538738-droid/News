/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { 
  Clock, 
  MapPin, 
  Globe, 
  Trophy, 
  Cpu, 
  BookOpen, 
  Film, 
  PlusCircle, 
  Trash2, 
  Edit, 
  Search, 
  Share2, 
  Check, 
  X, 
  AlertCircle,
  Image as ImageIcon,
  Flame,
  Newspaper
} from 'lucide-react';

interface NewsItem {
  id: string;
  category: string;
  image: string;
  titleUr?: string;
  titleEn?: string;
  descriptionUr?: string;
  descriptionEn?: string;
  dateUr?: string;
  dateEn?: string;
  
  // Legacy fields
  title?: string;
  description?: string;
  date?: string;
  categoryUr?: string;
}

// Pre-populated default news articles in Urdu & English
const DEFAULT_NEWS: NewsItem[] = [
  {
    id: "1",
    category: "pakistan",
    image: "https://images.unsplash.com/photo-1548685913-fe6574340a49?q=80&w=800",
    titleUr: "پاکستان میں نئی ڈیجیٹل پالیسی کا آغاز؛ نوجوانوں کے لیے لاکھوں ملازمتیں",
    titleEn: "New Digital Policy Launched in Pakistan, Creating Millions of Youth Jobs",
    descriptionUr: "حکومت پاکستان نے انفارمیشن ٹیکنالوجی کے شعبے میں انقلاب لانے کے لیے نئی قومی ڈیجیٹل پالیسی کا اعلان کر دیا ہے جس کے تحت ملک بھر میں نئے سافٹ ویئر پارکس قائم کیے جائیں گے اور نوجوانوں کو مفت فری لانسنگ کورسز اور بین الاقوامی سرٹیفیکیشنز کروائی جائیں گی تاکہ ملکی برآمدات میں تیز ترین اضافہ ممکن ہو سکے۔",
    descriptionEn: "The Government of Pakistan has announced a new National Digital Policy to revolutionize the Information Technology sector. Under this scheme, new software parks will be established nationwide, providing free freelancing courses and international certifications to youth to accelerate national export growth.",
    dateUr: "25 مئی 2026",
    dateEn: "May 25, 2026"
  },
  {
    id: "2",
    category: "world",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=800",
    titleUr: "خلائی مشن کی مریخ پر کامیاب لینڈنگ؛ پانی کے نئے ذخائر دریافت کرنے کا دعویٰ",
    titleEn: "Space Mission Successfully Lands on Mars; Fresh Water Reservoirs Discovered",
    descriptionUr: "بین الاقوامی خلائی تحقیقاتی ادارے نے مریخ پر اپنے جدید ترین روور کی لینڈنگ کا کامیاب دعویٰ کیا ہے۔ سائنس دانوں کے مطابق ابتدائی نمونوں سے مریخ کی سطح کے نیچے منجمد پانی کے بڑے ذخائر کی موجودگی کے شواہد ملے ہیں جو مستقبل میں انسانی بستیوں کے قیام میں سنگ میل ثابت ہو سکتے ہیں۔",
    descriptionEn: "International space research agencies have confirmed the successful landing of their state-of-the-art rover on Mars. Scientists state that initial soil samples suggest vast frozen water reservoirs exist beneath the celestial surface, serving as a landmark milestone for future human colonization.",
    dateUr: "25 مئی 2026",
    dateEn: "May 25, 2026"
  },
  {
    id: "3",
    category: "sports",
    image: "https://images.unsplash.com/photo-1531415080290-bc9854d909b4?q=80&w=800",
    titleUr: "قومی کرکٹ ٹیم کی شاندار کارکردگی؛ ٹی ٹوئنٹی سیریز میں تاریخی کامیابی",
    titleEn: "National Cricket Team Triumphs in Thrilling T20 Series Victory",
    descriptionUr: "قومی کرکٹ ٹیم نے شاندار کھیل کا مظاہرہ کرتے ہوئے فائنل میچ میں حریف ٹیم کو ہرا کر سیریز اپنے نام کر لی۔ کپتان کو بہترین بلے بازی اور وکٹ کیپنگ پر 'مین آف دی میچ' اور 'پلیئر آف دی ٹورنامنٹ' کا مشترکہ ایوارڈ دیا گیا۔ شائقینِ کرکٹ میں خوشی کی لہر دوڑ گئی۔",
    descriptionEn: "The national cricket team displayed magnificent form to defeat their opponents in the series finale. The captain was awarded combined 'Man of the Match' and 'Player of the Tournament' honors for exceptional batting and wicketkeeping, sparking celebratory waves among cricket fans globally.",
    dateUr: "24 مئی 2026",
    dateEn: "May 24, 2026"
  },
  {
    id: "4",
    category: "tech",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=800",
    titleUr: "مصنوعی ذہانت (AI) کے میدان میں بڑا بریک تھرو؛ جیمنی کا نیا حساس ترین ماڈل متعارف",
    titleEn: "AI Breakthrough: Next-Generation Gemini 3.5 Model Unveiled",
    descriptionUr: "جدید ترین مصنوعی ذہانت کا ماڈل جیمنی 3.5 پیش کر دیا گیا ہے جو نہ صرف پیچیدہ ترین ریاضیاتی اور سائنسی مسائل سیکنڈوں میں حل کر سکتا ہے بلکہ انسانی جذبات کو سمجھنے اور بہترین تخلیقی کہانیاں اور کوڈنگ کرنے کی غیر معمولی صلاحیت بھی رکھتا ہے۔",
    descriptionEn: "The cutting-edge artificial intelligence model, Gemini 3.5, has been introduced. It can solve highly complex mathematical and scientific challenges in seconds, and possesses unprecedented capabilities in reading human feelings, writing imaginative code, and crafting creative narratives.",
    dateUr: "24 مئی 2026",
    dateEn: "May 24, 2026"
  },
  {
    id: "5",
    category: "islamic",
    image: "https://images.unsplash.com/photo-1590075865003-e48277adc558?q=80&w=800",
    titleUr: "مسجد نبویؐ میں رمضان المبارک کی تیاریاں مکمل؛ زائرین کے لیے خصوصی انتظامات",
    titleEn: "Preparations Completed at Prophet's Mosque for Holy Month of Ramadan",
    descriptionUr: "مدینہ منورہ میں حرمین شریفین صدارت نے مسجد نبویؐ میں رمضان المبارک کے مقدس مہینے کے لیے تمام تر تیاریاں مکمل کر لی ہیں۔ زائرین کی سہولیت کے لیے جدید ترین سمارٹ ایپلیکیشنز، کثیر لسانی مترجمین، اب زمزم کی بلا تعطل فراہمی اور ایئر کنڈیشننگ کے خصوصی پلانٹس چوبیس گھنٹے فعال رکھے جائیں گے۔",
    descriptionEn: "The General Presidency in Madinah has completed all operational preparations in Masjid-an-Nabawi for the holy month of Ramadan. To assist worshipers, smart apps, multilingual translators, continuous Zamzam distribution, and high-efficiency air conditioning will operate around the clock.",
    dateUr: "23 مئی 2026",
    dateEn: "May 23, 2026"
  },
  {
    id: "6",
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800",
    titleUr: "سالانہ بین الاقوامی فلم فیسٹیول میں پاکستانی ثقافتی دستاویزی فلم نامزد",
    titleEn: "Pakistani Cultural Documentary Nominated at Annual International Film Festival",
    descriptionUr: "دنیا کے سب سے بڑے فلم فیسٹیول میں اس سال پاکستان کی مٹی اور موسیقی پر مبنی ایک خوبصورت دستاویزی فلم کو بین الاقوامی کیٹیگری میں نامزد کیا گیا ہے۔ نامور فلمی ناقدین کی جانب سے اس کے شاندار رول اور کہانی پیش کرنے کے خوبصورت انداز کو بے حد سراہا جا رہا ہے۔",
    descriptionEn: "An artistic documentary celebrating the rich soil, crafts, and music of Pakistan has been nominated in the international category at this year's global film festival. Renowned movie critics have showered immense praise upon its visual storytelling rhythm and profound emotional scope.",
    dateUr: "23 مئی 2026",
    dateEn: "May 23, 2026"
  }
];

// Preset images mapping for easy selection
const CATEGORY_PRESETS: { [key: string]: string[] } = {
  "pakistan": [
    "https://images.unsplash.com/photo-1548685913-fe6574340a49?q=80&w=800",
    "https://images.unsplash.com/photo-1528255671579-01b9e182ed1d?q=80&w=800",
    "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?q=80&w=800"
  ],
  "world": [
    "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=800",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800",
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800"
  ],
  "sports": [
    "https://images.unsplash.com/photo-1531415080290-bc9854d909b4?q=80&w=800",
    "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800",
    "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800"
  ],
  "tech": [
    "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=800",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800",
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800"
  ],
  "islamic": [
    "https://images.unsplash.com/photo-1590075865003-e48277adc558?q=80&w=800",
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=800",
    "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800"
  ],
  "entertainment": [
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800",
    "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800",
    "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=800"
  ]
};

const CATEGORIES_KEYS = ["all", "pakistan", "world", "sports", "tech", "islamic", "entertainment"];

const CATEGORY_MAP: { [key: string]: { ur: string; en: string } } = {
  "all": { ur: "تمام خبریں", en: "All News" },
  "pakistan": { ur: "پاکستان", en: "Pakistan" },
  "world": { ur: "دنیا", en: "World" },
  "sports": { ur: "کھیل", en: "Sports" },
  "tech": { ur: "ٹیکنالوجی", en: "Technology" },
  "islamic": { ur: "اسلامی", en: "Islamic" },
  "entertainment": { ur: "انٹرٹینمنٹ", en: "Entertainment" }
};

// Helper to normalized category keys supporting legacy data
const getCategoryKey = (cat: string): string => {
  if (!cat) return "pakistan";
  const norm = cat.trim();
  if (norm === "تمام خبریں" || norm === "All News" || norm === "all") return "all";
  if (norm === "پاکستان" || norm === "Pakistan" || norm === "pakistan") return "pakistan";
  if (norm === "دنیا" || norm === "World" || norm === "world") return "world";
  if (norm === "کھیل" || norm === "Sports" || norm === "sports") return "sports";
  if (norm === "ٹیکنالوجی" || norm === "Technology" || norm === "tech") return "tech";
  if (norm === "اسلامی" || norm === "Islamic" || norm === "islamic") return "islamic";
  if (norm === "انٹرٹینمنٹ" || norm === "Entertainment" || norm === "entertainment") return "entertainment";
  return "pakistan";
};

// Dynamic text getters based on active lang
const getTitle = (item: NewsItem, lang: 'ur' | 'en'): string => {
  if (lang === 'ur') {
    return item.titleUr || item.title || "";
  } else {
    return item.titleEn || item.title || "";
  }
};

const getDescription = (item: NewsItem, lang: 'ur' | 'en'): string => {
  if (lang === 'ur') {
    return item.descriptionUr || item.description || "";
  } else {
    return item.descriptionEn || item.description || "";
  }
};

const getDate = (item: NewsItem, lang: 'ur' | 'en'): string => {
  if (lang === 'ur') {
    return item.dateUr || item.date || "";
  } else {
    return item.dateEn || item.date || "";
  }
};

const TRANSLATIONS = {
  ur: {
    title: "ڈیلی بریکنگ نیوز",
    subtitle: "THE DAILY JOURNAL • اردو ایڈیشن",
    breakingNews: "بریکنگ نیوز",
    allNews: "تمام خبریں",
    searchPlaceholder: "خبریں تلاش کریں...",
    totalNews: "کل خبریں:",
    publishNews: "شائع کریں",
    editNewsHeader: "مضمون میں ترمیم کریں",
    publishNewsHeader: "نیا چوبیس گھنٹے کالم شائع کریں",
    editSubText: "تبدیلیوں کے بعد 'تبدیلیاں محفوظ کریں' کا سرخ بٹن پریس کریں",
    publishSubText: "پورٹل پر فوری طور پر سچی اور مستند خبر شائع کریں",
    cancel: "منسوخ",
    newsTitleUr: "خبر کا عنوان (اردو) *",
    newsTitleEn: "خبر کا عنوان (انگلش)",
    titlePlaceholderUr: "سرخی یا خبر کا عنوان اردو میں درج کریں",
    titlePlaceholderEn: "Enter news headline in English",
    selectCategory: "کیٹیگری منتخب کریں",
    postDate: "پبلشنگ تاریخ",
    imageUrl: "تصویر کا یو آر ایل *",
    presetsTitle: "خوبصورت پیش سیٹ تصاویر مینو:",
    detailsUr: "تفصیل درج کریں (اردو) *",
    detailsEn: "تفصیل درج کریں (انگلش)",
    detailsPlaceholderUr: "مضمون کی تفصیل اور اہم معلومات یہاں لکھیں...",
    detailsPlaceholderEn: "Write full description or news content in English...",
    portalStats: "براہ راست نیوز روم شماریات",
    totalPublished: "کل پبلش کالمز:",
    resetData: "اصلی ڈیٹا دوبارہ ری سیٹ کریں",
    aboutText: "ہمارا تعهد قارئین تک غیر جانبدارانہ سچی اور سنسنی خیز بریکنگ خبریں پہنچانا ہے۔ ہمارے تمام قارئین خود خبریں لکھنے، تصاویر منتخب کرنے اور انہیں پورٹل پر پبلش کرنے کی مکمل آزادی رکھتے ہیں۔",
    copySuccess: "خبر کا لنک اور متن کلپ بورڈ پر کاپی ہو گیا ہے!",
    copied: "لنک کاپی ہوگیا",
    share: "شیئر کریں",
    editBtn: "ترمیم کریں",
    deleteBtn: "حذف کریں",
    specialReport: "خاص رپورٹ",
    emptyState: "درج کردہ تلاش یا کیٹیگری کے مطابق کوئی مضمون نہیں ملا۔",
    viewAllBtn: "دوبارہ تمام مضامین دیکھیں",
    confirmDelete: "کیا آپ واقعی اس خبر کو حذف کرنا چاہتے ہیں؟",
    confirmReset: "کیا آپ تمام خبروں کو ری سیٹ کرنا چاہتے ہیں؟ اس سے لکھی ہوئی نئی خبریں ختم ہو جائیں گی۔",
    fillAllFieldsUr: "براہ کرم اردو عنوان اور اردو تفصیل لازمی فراہم کریں۔",
    fillAllFieldsEn: "Please fill in all mandatory fields.",
    saveChanges: "بدیلیاں محفوظ کریں",
    trendTitle: "کیٹیگریز کے مطابق فلو کا تجزیہ:",
    successAdd: "مبارک ہو! نئی خبر کامیابی کے ساتھ پوسٹ کر دی گئی ہے!",
    successUpdate: "خبر کامیابی کے ساتھ اپ ڈیٹ کر دی گئی ہے!",
    successDelete: "خبر کامیابی کے ساتھ حذف کر دی گئی ہے۔",
    successReset: "خبریں کامیابی سے ری سیٹ کر دی گئیں۔",
    trendTitleGraph: "موضوعات کے مطابق گراف چارٹ"
  },
  en: {
    title: "Daily Breaking News",
    subtitle: "THE DAILY JOURNAL • ENGLISH PORTAL",
    breakingNews: "BREAKING NEWS",
    allNews: "All News",
    searchPlaceholder: "Search headlines...",
    totalNews: "Total News:",
    publishNews: "Publish Column",
    editNewsHeader: "Edit News Article",
    publishNewsHeader: "Post New Editorial Story",
    editSubText: "After modifying details, press the 'Save Changes' button",
    publishSubText: "Publish real and authentic news instantly on the public portal",
    cancel: "Cancel",
    newsTitleUr: "News Title (Urdu) *",
    newsTitleEn: "News Title (English)",
    titlePlaceholderUr: "Enter news headline in Urdu",
    titlePlaceholderEn: "Enter news headline in English",
    selectCategory: "Select Category",
    postDate: "Post Date",
    imageUrl: "Image URL *",
    presetsTitle: "Category Beautiful Presets:",
    detailsUr: "Description (Urdu) *",
    detailsEn: "Description (English)",
    detailsPlaceholderUr: "Write news description in Urdu...",
    detailsPlaceholderEn: "Write full description or news content in English...",
    portalStats: "Live Newsroom Statistics",
    totalPublished: "Total Published Columns:",
    resetData: "Restore Editorial Defaults",
    aboutText: "Our mission is to foster authentic, unbiased journalism at all times. All readers have complete freedom to write stories, choose photos, and publish instantly on this portal.",
    copySuccess: "News link and details copied description to clipboard!",
    copied: "Copied!",
    share: "Share Story",
    editBtn: "Edit Story",
    deleteBtn: "Delete",
    specialReport: "Spotlight Coverage",
    emptyState: "No articles found matching the query or category.",
    viewAllBtn: "View All Columns",
    confirmDelete: "Are you sure you want to delete this news article?",
    confirmReset: "Are you sure you want to reset all news to default template backup?",
    fillAllFieldsUr: "Please provide Urdu title and description.",
    fillAllFieldsEn: "Please fill in all mandatory fields.",
    saveChanges: "Save Changes",
    trendTitle: "Category News Distribution:",
    successAdd: "New article successfully published!",
    successUpdate: "Article successfully updated!",
    successDelete: "Article successfully deleted.",
    successReset: "News restored to template defaults.",
    trendTitleGraph: "Topic Coverage Analytics Graph"
  }
};

export default function App() {
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [currentCategory, setCurrentCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentTime, setCurrentTime] = useState<string>("");
  const [lang, setLang] = useState<'ur' | 'en'>('ur');
  
  // Form input states
  const [titleUrInput, setTitleUrInput] = useState<string>("");
  const [titleEnInput, setTitleEnInput] = useState<string>("");
  const [imageInput, setImageInput] = useState<string>("");
  const [categoryInput, setCategoryInput] = useState<string>("pakistan");
  const [descriptionUrInput, setDescriptionUrInput] = useState<string>("");
  const [descriptionEnInput, setDescriptionEnInput] = useState<string>("");
  
  // Editing state
  const [editingId, setEditingId] = useState<string | null>(null);

  // Success and Error feedback states
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load from local storage or set defaults on initial mount
  useEffect(() => {
    const savedNews = localStorage.getItem('news_list');
    if (savedNews) {
      try {
        setNewsList(JSON.parse(savedNews));
      } catch (err) {
        setNewsList(DEFAULT_NEWS);
      }
    } else {
      setNewsList(DEFAULT_NEWS);
      localStorage.setItem('news_list', JSON.stringify(DEFAULT_NEWS));
    }
  }, []);

  // Sync news list to local storage
  const saveToLocalStorage = (list: NewsItem[]) => {
    setNewsList(list);
    localStorage.setItem('news_list', JSON.stringify(list));
  };

  // Continuous localized bilingual Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      if (lang === 'ur') {
        const options: Intl.DateTimeFormatOptions = { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric',
          hour: '2-digit', 
          minute: '2-digit', 
          second: '2-digit',
          hour12: true
        };
        setCurrentTime(now.toLocaleString('ur-PK', options));
      } else {
        const options: Intl.DateTimeFormatOptions = { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric',
          hour: '2-digit', 
          minute: '2-digit', 
          second: '2-digit',
          hour12: true
        };
        setCurrentTime(now.toLocaleString('en-US', options));
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [lang]);

  // Dismiss feedback automatically after 4 seconds
  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => {
        setFeedback(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  // Handle preset image click
  const selectPresetImage = (url: string) => {
    setImageInput(url);
  };

  // Handle Form Submission (Add or Update)
  const handleSubmitNews = (e: React.FormEvent) => {
    e.preventDefault();

    if (!titleUrInput.trim()) {
      setFeedback({ type: 'error', message: TRANSLATIONS[lang].fillAllFieldsUr });
      return;
    }
    if (!imageInput.trim()) {
      setFeedback({ type: 'error', message: lang === 'ur' ? 'براہ کرم تصویر کا درست URL فراہم کریں' : 'Please provide a valid image URL' });
      return;
    }
    if (!descriptionUrInput.trim()) {
      setFeedback({ type: 'error', message: lang === 'ur' ? 'براہ کرم اردو تفصیل فراہم کریں' : 'Please provide Urdu description' });
      return;
    }

    const today = new Date();
    const formattedDateUr = today.toLocaleString('ur-PK', { day: 'numeric', month: 'long', year: 'numeric' });
    const formattedDateEn = today.toLocaleString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

    // Fallback: if English field empty, copy the value from Urdu field or generic translation
    const finalTitleEn = titleEnInput.trim() || titleUrInput.trim();
    const finalDescriptionEn = descriptionEnInput.trim() || descriptionUrInput.trim();

    if (editingId) {
      // Edit mode
      const updatedList = newsList.map(item => {
        if (item.id === editingId) {
          return {
            ...item,
            category: categoryInput,
            image: imageInput.trim(),
            titleUr: titleUrInput.trim(),
            titleEn: finalTitleEn,
            descriptionUr: descriptionUrInput.trim(),
            descriptionEn: finalDescriptionEn,
          };
        }
        return item;
      });
      saveToLocalStorage(updatedList);
      setFeedback({ type: 'success', message: TRANSLATIONS[lang].successUpdate });
      setEditingId(null);
    } else {
      // Create mode
      const newItem: NewsItem = {
        id: Date.now().toString(),
        category: categoryInput,
        image: imageInput.trim(),
        titleUr: titleUrInput.trim(),
        titleEn: finalTitleEn,
        descriptionUr: descriptionUrInput.trim(),
        descriptionEn: finalDescriptionEn,
        dateUr: formattedDateUr,
        dateEn: formattedDateEn,
      };
      const updatedList = [newItem, ...newsList];
      saveToLocalStorage(updatedList);
      setFeedback({ type: 'success', message: TRANSLATIONS[lang].successAdd });
    }

    // Reset inputs
    setTitleUrInput("");
    setTitleEnInput("");
    setImageInput("");
    setDescriptionUrInput("");
    setDescriptionEnInput("");
  };

  // Edit action
  const handleEditNews = (item: NewsItem) => {
    setEditingId(item.id);
    setTitleUrInput(item.titleUr || item.title || "");
    setTitleEnInput(item.titleEn || item.title || "");
    setImageInput(item.image);
    setCategoryInput(getCategoryKey(item.category));
    setDescriptionUrInput(item.descriptionUr || item.description || "");
    setDescriptionEnInput(item.descriptionEn || item.description || "");

    // Scroll smoothly to form
    const formElement = document.getElementById("post-form-section");
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cancel Edit Mode
  const handleCancelEdit = () => {
    setEditingId(null);
    setTitleUrInput("");
    setTitleEnInput("");
    setImageInput("");
    setDescriptionUrInput("");
    setDescriptionEnInput("");
  };

  // Delete action
  const handleDeleteNews = (id: string, name: string) => {
    if (confirm(`${TRANSLATIONS[lang].confirmDelete}\n"${name}"`)) {
      const updatedList = newsList.filter(item => item.id !== id);
      saveToLocalStorage(updatedList);
      setFeedback({ type: 'success', message: TRANSLATIONS[lang].successDelete });
    }
  };

  // Handle share (just visual copy link or copy text simulation)
  const handleShare = (item: NewsItem) => {
    const activeTitle = getTitle(item, lang);
    const activeDesc = getDescription(item, lang);
    const textToCopy = `🔥 ${TRANSLATIONS[lang].breakingNews}: ${activeTitle}\n\n${activeDesc}\n\n${TRANSLATIONS[lang].aboutText}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(item.id);
    setFeedback({ type: 'success', message: TRANSLATIONS[lang].copySuccess });
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Reset all to default news fallback
  const handleResetToDefaults = () => {
    if (confirm(TRANSLATIONS[lang].confirmReset)) {
      saveToLocalStorage(DEFAULT_NEWS);
      setFeedback({ type: 'success', message: TRANSLATIONS[lang].successReset });
    }
  };

  // Filter and search logic
  const filteredNews = newsList.filter(item => {
    const matchesCategory = currentCategory === "all" || getCategoryKey(item.category) === currentCategory;
    const titleText = (getTitle(item, lang) || "").toLowerCase();
    const descText = (getDescription(item, lang) || "").toLowerCase();
    const catLabel = (CATEGORY_MAP[getCategoryKey(item.category)]?.[lang] || "").toLowerCase();
    
    const matchesSearch = titleText.includes(searchQuery.toLowerCase()) || 
                          descText.includes(searchQuery.toLowerCase()) ||
                          catLabel.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate stats for admin dashboard
  const stats = {
    total: newsList.length,
    pakistan: newsList.filter(n => getCategoryKey(n.category) === "pakistan").length,
    world: newsList.filter(n => getCategoryKey(n.category) === "world").length,
    sports: newsList.filter(n => getCategoryKey(n.category) === "sports").length,
    tech: newsList.filter(n => getCategoryKey(n.category) === "tech").length,
    islamic: newsList.filter(n => getCategoryKey(n.category) === "islamic").length,
    entertainment: newsList.filter(n => getCategoryKey(n.category) === "entertainment").length,
  };

  // Chart data formatted for Recharts
  const chartData = [
    { name: CATEGORY_MAP["pakistan"][lang], newsCount: stats.pakistan, fill: "#990000" },
    { name: CATEGORY_MAP["world"][lang], newsCount: stats.world, fill: "#990000" },
    { name: CATEGORY_MAP["sports"][lang], newsCount: stats.sports, fill: "#990000" },
    { name: CATEGORY_MAP["tech"][lang], newsCount: stats.tech, fill: "#990000" },
    { name: CATEGORY_MAP["islamic"][lang], newsCount: stats.islamic, fill: "#990000" },
    { name: CATEGORY_MAP["entertainment"][lang], newsCount: stats.entertainment, fill: "#990000" }
  ];

  // Icon switcher helper based on category 
  const getCategoryIcon = (cat: string) => {
    const key = getCategoryKey(cat);
    switch (key) {
      case "pakistan": return <MapPin className="w-3.5 h-3.5 text-red-700" />;
      case "world": return <Globe className="w-3.5 h-3.5 text-red-700" />;
      case "sports": return <Trophy className="w-3.5 h-3.5 text-red-700" />;
      case "tech": return <Cpu className="w-3.5 h-3.5 text-red-700" />;
      case "islamic": return <BookOpen className="w-3.5 h-3.5 text-red-700" />;
      case "entertainment": return <Film className="w-3.5 h-3.5 text-red-700" />;
      default: return <Newspaper className="w-3.5 h-3.5 text-red-700" />;
    }
  };

  // Top/Latest Headline item for the Hero element
  const heroArticle = filteredNews[0] || (newsList[0] ? newsList[0] : null);

  return (
    <div className="min-h-screen bg-[#fdfdfb] text-[#1a1a1a] pb-16 flex flex-col font-sans selection:bg-red-600 selection:text-white" dir={lang === 'ur' ? 'rtl' : 'ltr'} id="news-portal-root">
      
      {/* HEADER SECTION - CLASSIC JOURNAL HEADER WITH YELLOW LOGO & EDITORIAL NAVIGATION */}
      <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-sm" id="main-header">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row justify-between items-center gap-4">
          
          {/* Main Logo Graphic and Title - Yellow circular badge on the left */}
          <div className="flex items-center gap-4" id="main-brand">
            <div className="bg-[#f0e130] text-black w-14 h-14 rounded-full flex items-center justify-center font-serif font-black text-2xl shadow-sm border border-black shrink-0">
              N<span className="text-red-700 font-cinzel">e</span>ws
            </div>
            <div className={`text-${lang === 'ur' ? 'right' : 'left'}`}>
              <h1 className="text-3xl md:text-4xl font-black font-cinzel text-black flex items-center gap-1.5 tracking-tight">
                <span>{TRANSLATIONS[lang].title}</span>
                <span className="w-2.5 h-2.5 bg-red-700 rounded-full inline-block animate-pulse align-middle"></span>
              </h1>
              <span className="text-[10px] uppercase text-zinc-650 font-mono tracking-widest block mt-0.5" dir="ltr">
                {TRANSLATIONS[lang].subtitle}
              </span>
            </div>
          </div>

          {/* Centered/Right Aligned Navigation Bar based on active template screenshot */}
          <nav className="flex flex-wrap items-center justify-center gap-1 md:gap-2 text-xs font-black uppercase tracking-wider font-sans py-1" id="classic-top-nav">
            <button 
              onClick={() => { setCurrentCategory("all"); setSearchQuery(""); }}
              className={`px-3 py-1.5 transition-all cursor-pointer ${currentCategory === 'all' && !searchQuery ? 'bg-red-700 text-white font-bold' : 'text-zinc-800 hover:text-red-700'}`}
            >
              HOME
            </button>
            <button 
              onClick={() => { setCurrentCategory("pakistan"); }}
              className={`px-3 py-1.5 transition-all cursor-pointer ${currentCategory === 'pakistan' ? 'bg-red-700 text-white font-bold' : 'text-zinc-800 hover:text-red-700'}`}
            >
              PAKISTAN
            </button>
            <button 
              onClick={() => { setCurrentCategory("world"); }}
              className={`px-3 py-1.5 transition-all cursor-pointer ${currentCategory === 'world' ? 'bg-red-700 text-white font-bold' : 'text-zinc-800 hover:text-red-700'}`}
            >
              WORLD
            </button>
            <button 
              onClick={() => { setCurrentCategory("sports"); }}
              className={`px-3 py-1.5 transition-all cursor-pointer ${currentCategory === 'sports' ? 'bg-red-700 text-white font-bold' : 'text-zinc-800 hover:text-red-700'}`}
            >
              SPORTS
            </button>
            <button 
              onClick={() => { setCurrentCategory("tech"); }}
              className={`px-3 py-1.5 transition-all cursor-pointer ${currentCategory === 'tech' ? 'bg-red-700 text-white font-bold' : 'text-zinc-800 hover:text-red-700'}`}
            >
              TECHNOLOGY
            </button>
            <button 
              onClick={() => { setCurrentCategory("islamic"); }}
              className={`px-3 py-1.5 transition-all cursor-pointer ${currentCategory === 'islamic' ? 'bg-red-700 text-white font-bold' : 'text-zinc-800 hover:text-red-700'}`}
            >
              ISLAMIC
            </button>
            <div className="h-4 w-[1px] bg-zinc-350 mx-1 hidden md:block"></div>
            
            {/* Language switches wrapped inside top menu beautifully */}
            <div className="bg-zinc-100 p-0.5 rounded flex items-center shadow-inner" id="language-switcher-pill">
              <button 
                type="button"
                onClick={() => setLang('ur')}
                className={`px-2.5 py-1.5 rounded text-[11px] font-bold tracking-wide transition-all cursor-pointer ${
                  lang === 'ur' 
                    ? 'bg-red-700 text-white font-bold scale-105 shadow-sm' 
                    : 'text-zinc-650 hover:text-black hover:bg-zinc-200'
                }`}
              >
                اردو
              </button>
              <button 
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1.5 rounded text-[11px] font-bold tracking-wide transition-all cursor-pointer ${
                  lang === 'en' 
                    ? 'bg-red-700 text-white font-bold scale-105 shadow-sm' 
                    : 'text-zinc-650 hover:text-black hover:bg-zinc-200'
                }`}
              >
                EN
              </button>
            </div>
          </nav>

          {/* Real-time editorial clock */}
          <div className="hidden lg:flex items-center gap-2 border-l border-zinc-300 pl-4 py-1" id="classic-info-box">
            <Clock className="w-4 h-4 text-red-700" />
            <div className="text-xs font-mono font-bold text-zinc-700" dir={lang === 'ur' ? 'rtl' : 'ltr'}>
              {currentTime || (lang === 'ur' ? "لوڈ ہو رہا ہے..." : "Loading...")}
            </div>
          </div>

        </div>
      </header>

      {/* EDITORIAL RED TICKER BAR */}
      <div className="bg-[#990000] text-white font-medium border-y-2 border-black overflow-hidden py-1.5" id="ticker-banner">
        <div className="max-w-7xl mx-auto px-6 flex items-center">
          
          {/* Fixed Badge Indicator */}
          <div className={`bg-black text-white font-black px-2.5 py-0.5 rounded text-xs flex items-center gap-1 shrink-0 ${lang === 'ur' ? 'ml-4' : 'mr-4'}`}>
            <Flame className="w-3.5 h-3.5 text-yellow-400 animate-bounce" />
            <span className="font-serif">{TRANSLATIONS[lang].breakingNews}</span>
          </div>

          {/* Continuous Ticker list with dynamic translations */}
          <div className="relative w-full overflow-hidden h-6 flex items-center">
            <div className="absolute whitespace-nowrap scroll-smooth flex items-center gap-12 font-medium cursor-pointer animate-ticker text-xs text-zinc-100 hover:text-white">
              {newsList.map((item) => (
                <span key={item.id} className="inline-flex items-center gap-2">
                  <span className="text-yellow-400 font-extrabold">•</span>
                  <span className="font-semibold underline leading-none">{getTitle(item, lang)}</span>
                </span>
              ))}
              {/* Duplicate list to make scrolling loop seamless */}
              {newsList.map((item) => (
                <span key={`dup-${item.id}`} className="inline-flex items-center gap-2">
                  <span className="text-yellow-400 font-extrabold">•</span>
                  <span className="font-semibold underline leading-none">{getTitle(item, lang)}</span>
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* FILTER SEARCH SUB-BAR */}
      <div className="bg-white border-b border-zinc-300 py-3" id="nav-and-search">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Directory Active Category Trail */}
          <div className="text-xs font-bold font-mono text-zinc-700" id="dir-trail">
            <span className="text-zinc-450 uppercase">ARCHIVES &gt; </span> 
            <span className="text-red-700 underline uppercase">
              {CATEGORY_MAP[currentCategory]?.[lang] || currentCategory}
            </span>
          </div>

          {/* Modern search filter */}
          <div className="relative w-full md:w-80 shadow-sm border border-black overflow-hidden" id="search-box-container">
            <input
              type="text"
              placeholder={TRANSLATIONS[lang].searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full ${lang === 'ur' ? 'pr-9 pl-4' : 'pl-9 pr-4'} py-1.5 bg-zinc-50 hover:bg-white text-xs text-black outline-none font-medium transition-all`}
              dir={lang === 'ur' ? 'rtl' : 'ltr'}
            />
            <Search className={`w-3.5 h-3.5 text-zinc-650 absolute ${lang === 'ur' ? 'right-3' : 'left-3'} top-2.5 pointer-events-none`} />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className={`absolute ${lang === 'ur' ? 'left-3' : 'right-3'} top-2 text-zinc-700 hover:text-black`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>
      </div>

      {/* FEEDBACK ALERT SCREEN */}
      {feedback && (
        <div className="max-w-7xl mx-auto px-6 w-full mt-4" id="feedback-alert">
          <div className={`p-4 rounded border text-xs font-bold flex items-start gap-3 shadow-sm ${
            feedback.type === 'success' 
              ? 'bg-emerald-50 border-emerald-400 text-emerald-800' 
              : 'bg-rose-50 border-rose-400 text-rose-800'
          }`}>
            <AlertCircle className={`w-4 h-4 shrink-0 mt-0.5 ${feedback.type === 'success' ? 'text-emerald-600' : 'text-rose-600'}`} />
            <div>{feedback.message}</div>
          </div>
        </div>
      )}

      {/* MAIN CONTAINER: TRADITIONAL 3-COLUMN NEWSPAPER LAYOUT */}
      <main className="max-w-7xl mx-auto px-6 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 w-full flex-grow items-start">
        
        {/* COLUMN 1: "LATEST NEWS" TEXT LIST (LEFT SIDEBAR - 3 SPANS ON DESKTOP) */}
        <div className="lg:col-span-3 border-r border-zinc-200 pr-4 flex flex-col gap-4 self-stretch" id="left-latest-column">
          <div className="border-b-4 border-black pb-1 mb-2">
            <h2 className="font-serif font-black text-base text-black tracking-tight uppercase flex items-center justify-between">
              <span>LATEST NEWS</span>
              <span className="text-red-700 font-mono text-sm">●</span>
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-zinc-200" id="latest-news-list">
            {newsList.slice(0, 9).map((item, idx) => (
              <div 
                key={item.id} 
                onClick={() => {
                  setCurrentCategory(getCategoryKey(item.category));
                  const element = document.getElementById(`news-card-${item.id}`);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
                className="py-3 hover:bg-zinc-50 cursor-pointer transition-colors group"
              >
                <h4 className="font-serif text-sm font-bold text-zinc-900 group-hover:text-red-700 group-hover:underline leading-snug line-clamp-3">
                  {getTitle(item, lang)}
                </h4>
                <div className="flex items-center gap-1.5 mt-1.5 text-[10px] text-zinc-500 font-mono">
                  <span>{idx + 1} hr ago</span>
                  <span>•</span>
                  <span className="uppercase text-red-700 font-bold">{CATEGORY_MAP[getCategoryKey(item.category)]?.[lang]}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick interactive note */}
          <div className="bg-[#faf9f5] border border-zinc-300 p-3 mt-4 text-[10px] text-zinc-650 leading-normal font-sans rounded">
            <span className="font-bold text-black uppercase block mb-1">INTERACTIVE DESK</span>
            Click on any headline in the left sidebar to navigate and view full report details instantly.
          </div>
        </div>

        {/* COLUMN 2: MAIN FEATURE AND CARDS STREAM (MIDDLE COLUMN - 6 SPANS ON DESKTOP) */}
        <div className="lg:col-span-6 flex flex-col gap-6" id="news-newsfeed-container">
          
          {/* Dynamic Section Header */}
          <div className="border-b-4 border-red-700 pb-2 flex justify-between items-center" id="contents-header-title">
            <h2 className="font-serif text-lg font-extrabold text-black tracking-tight uppercase flex items-center gap-2">
              <span className="w-1.5 h-5 bg-red-700 inline-block"></span>
              <span>
                {currentCategory === "all" 
                  ? (lang === 'ur' ? 'خصوصی خبر نامہ' : 'EXCLUSIVES & COVERS') 
                  : (lang === 'ur' 
                    ? `${CATEGORY_MAP[currentCategory]?.[lang]} کی خبریں` 
                    : `${CATEGORY_MAP[currentCategory]?.[lang]} NEWS`)}
              </span>
            </h2>
            <span className="text-[10px] border border-black bg-white text-zinc-805 px-2 py-0.5 font-bold font-mono">
              TOTAL ITEMS: <span className="text-red-700">{filteredNews.length}</span>
            </span>
          </div>

          {/* EMPTY STATE */}
          {filteredNews.length === 0 && (
            <div className="border border-double border-zinc-300 p-8 text-center bg-[#faf9f5]" id="empty-state">
              <span className="text-4xl block mb-2">📰</span>
              <p className="text-sm font-serif font-bold text-zinc-800 leading-relaxed mb-4">
                {TRANSLATIONS[lang].emptyState}
              </p>
              <button 
                onClick={() => { setSearchQuery(""); setCurrentCategory("all"); }}
                className="bg-red-700 hover:bg-red-808 text-white font-bold px-4 py-1.5 text-xs shadow-sm transition inline-block uppercase cursor-pointer"
              >
                {TRANSLATIONS[lang].viewAllBtn}
              </button>
            </div>
          )}

          {/* BIG FEATURED SPOTLIGHT ARTICLE (The centerpiece header story inside screenshot) */}
          {heroArticle && !searchQuery && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="border-b-4 border-zinc-300 pb-6 group" 
              id="featured-hero-card"
            >
              {/* Image banner */}
              <div className="relative h-72 md:h-96 w-full overflow-hidden bg-zinc-105 border border-zinc-300">
                <img 
                  src={heroArticle.image} 
                  alt={getTitle(heroArticle, lang)}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800";
                  }}
                />
                <div className={`absolute top-4 ${lang === 'ur' ? 'right-4' : 'left-4'} bg-red-700 text-white text-[10px] font-black tracking-widest px-3 py-1 border border-black shadow`}>
                  {CATEGORY_MAP[getCategoryKey(heroArticle.category)]?.[lang]}
                </div>
                <div className={`absolute bottom-4 ${lang === 'ur' ? 'left-4' : 'right-4'} bg-black text-white text-[9px] font-bold px-3 py-1 tracking-wider`}>
                  {TRANSLATIONS[lang].specialReport}
                </div>
              </div>

              {/* Text content details */}
              <div className="pt-4" id="hero-headlines-body">
                <div className="flex items-center gap-2 text-[11px] text-zinc-500 mb-1.5 font-mono">
                  <Clock className="w-3.5 h-3.5 text-red-700" />
                  <span>{getDate(heroArticle, lang)}</span>
                </div>
                
                <h3 className="font-serif text-xl md:text-2xl font-black text-black mb-3 group-hover:text-red-700 group-hover:underline leading-tight">
                  {getTitle(heroArticle, lang)}
                </h3>
                
                <p className="text-zinc-800 text-xs md:text-sm leading-relaxed mb-4 text-justify font-serif">
                  {getDescription(heroArticle, lang)}
                </p>

                {/* Operations & Author attribution with Screenshot red signature color */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-zinc-300 pt-3">
                  <div className="text-xs text-red-700 font-serif font-black italic">
                    By {"Torquent Per Nostra"} • {CATEGORY_MAP[getCategoryKey(heroArticle.category)]?.[lang]} report
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleEditNews(heroArticle)}
                      className="p-1.5 bg-zinc-100 text-zinc-700 hover:text-red-700 hover:bg-zinc-200 border border-zinc-300 rounded transition text-xs flex items-center gap-1 cursor-pointer"
                      title={TRANSLATIONS[lang].editBtn}
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>{TRANSLATIONS[lang].editBtn}</span>
                    </button>
                    <button 
                      onClick={() => handleDeleteNews(heroArticle.id, getTitle(heroArticle, lang))}
                      className="p-1.5 bg-zinc-100 text-zinc-700 hover:text-red-700 hover:bg-zinc-200 border border-zinc-300 rounded transition text-xs flex items-center gap-1 cursor-pointer"
                      title={TRANSLATIONS[lang].deleteBtn}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{TRANSLATIONS[lang].deleteBtn}</span>
                    </button>
                    <button 
                      onClick={() => handleShare(heroArticle)}
                      className="p-1.5 bg-red-700 text-white hover:bg-red-850 transition text-xs flex items-center gap-1.5 shadow cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{copiedId === heroArticle.id ? TRANSLATIONS[lang].copied : TRANSLATIONS[lang].share}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* SECONDARY EDITORIAL NEWS GRID - 2 columns side-by-side exactly like the image layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="regular-articles-grid">
            {filteredNews.slice(heroArticle && !searchQuery ? 1 : 0).map((item) => (
              <article 
                key={item.id} 
                id={`news-card-${item.id}`}
                className="border-b border-zinc-200 pb-4 flex flex-col justify-between group"
              >
                {/* Photo */}
                <div className="relative h-44 w-full overflow-hidden bg-zinc-100 border border-zinc-200 mb-3">
                  <img 
                    src={item.image} 
                    alt={getTitle(item, lang)} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800";
                    }}
                  />
                  <span className={`absolute top-2 ${lang === 'ur' ? 'right-2' : 'left-2'} bg-black/85 border border-zinc-400 text-white text-[9px] font-bold px-2.5 py-0.5`}>
                    {CATEGORY_MAP[getCategoryKey(item.category)]?.[lang]}
                  </span>
                </div>

                {/* Content details */}
                <div className="flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[10px] text-zinc-500 font-mono block mb-1">{getDate(item, lang)}</span>
                    <h3 className="font-serif text-base font-bold text-black mb-2 group-hover:text-red-700 group-hover:underline leading-snug line-clamp-2">
                      {getTitle(item, lang)}
                    </h3>
                    <p className="text-zinc-750 text-xs leading-relaxed line-clamp-3 mb-3 text-justify">
                      {getDescription(item, lang)}
                    </p>
                  </div>

                  {/* Actions & Attribution in bright red */}
                  <div className="mt-2 pt-2 border-t border-dotted border-zinc-300 flex items-center justify-between text-xs">
                    <span className="text-red-700 font-black italic text-[11px]">By Torquent</span>
                    
                    <div className="flex gap-1.5">
                      <button 
                        onClick={() => handleEditNews(item)}
                        className="p-1 text-zinc-650 hover:text-red-700 hover:bg-zinc-100 border border-zinc-300 rounded transition cursor-pointer"
                        title={TRANSLATIONS[lang].editBtn}
                      >
                        <Edit className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => handleDeleteNews(item.id, getTitle(item, lang))}
                        className="p-1 text-zinc-650 hover:text-red-700 hover:bg-zinc-100 border border-zinc-300 rounded transition cursor-pointer"
                        title={TRANSLATIONS[lang].deleteBtn}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => handleShare(item)}
                        className="p-1 text-red-700 hover:text-white hover:bg-red-700 border border-red-700 rounded transition cursor-pointer"
                        title={TRANSLATIONS[lang].share}
                      >
                        <Share2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* EDITORIAL CONTRIBUTION SUBMISSION DESK (Beautifully integrated contribution form) */}
          <section className="bg-[#faf9f5] border-4 border-double border-zinc-800 p-6 mt-4 animate-fade-in" id="post-form-section">
            <header className="border-b border-black pb-3 mb-4">
              <h3 className="text-base font-serif font-black text-black flex items-center gap-2 uppercase">
                <PlusCircle className="w-5 h-5 text-red-700" />
                <span>{editingId ? TRANSLATIONS[lang].editNewsHeader : TRANSLATIONS[lang].publishNewsHeader}</span>
              </h3>
              <p className="text-[10px] text-zinc-600 font-serif leading-relaxed mt-1">
                {editingId ? TRANSLATIONS[lang].editSubText : TRANSLATIONS[lang].publishSubText}
              </p>
            </header>

            <form onSubmit={handleSubmitNews} className="flex flex-col gap-4">
              
              {/* INPUT: News Title in Urdu */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-zinc-800 font-serif">
                  {TRANSLATIONS[lang].newsTitleUr}
                </label>
                <input 
                  type="text" 
                  value={titleUrInput}
                  onChange={(e) => setTitleUrInput(e.target.value)}
                  placeholder={TRANSLATIONS[lang].titlePlaceholderUr}
                  className="w-full px-3 py-1.5 bg-white border border-zinc-400 focus:border-red-700 text-black text-xs outline-none font-medium transition"
                  required
                />
              </div>

              {/* INPUT: News Title in English (Optional) */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-zinc-800 font-serif">
                  {TRANSLATIONS[lang].newsTitleEn}
                </label>
                <input 
                  type="text" 
                  value={titleEnInput}
                  onChange={(e) => setTitleEnInput(e.target.value)}
                  placeholder={TRANSLATIONS[lang].titlePlaceholderEn}
                  className="w-full px-3 py-1.5 bg-white border border-zinc-400 focus:border-red-700 text-black text-xs outline-none font-medium transition"
                />
              </div>

              {/* INPUT: Category selection & Date */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-zinc-800 font-serif">{TRANSLATIONS[lang].selectCategory}</label>
                  <select 
                    value={categoryInput}
                    onChange={(e) => {
                      setCategoryInput(e.target.value);
                      const presets = CATEGORY_PRESETS[e.target.value];
                      if (presets && presets.length > 0) {
                        setImageInput(presets[0]);
                      }
                    }}
                    className="w-full px-3 py-1.5 bg-white border border-zinc-400 focus:border-red-700 text-black text-xs outline-none font-semibold transition cursor-pointer"
                  >
                    {CATEGORIES_KEYS.filter(c => c !== "all").map(catKey => (
                      <option key={catKey} value={catKey} className="bg-white">
                        {CATEGORY_MAP[catKey]?.[lang] || catKey}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-zinc-800 font-serif">{TRANSLATIONS[lang].postDate}</label>
                  <input 
                    type="text" 
                    value={new Date().toLocaleDateString(lang === 'ur' ? 'ur-PK' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                    disabled
                    className="w-full px-3 py-1.5 bg-zinc-100 border border-zinc-300 text-zinc-600 text-xs text-center font-bold font-mono"
                  />
                </div>
              </div>

              {/* INPUT: News Image URL */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center mb-0.5">
                  <label className="text-xs font-bold text-zinc-800 font-serif">{TRANSLATIONS[lang].imageUrl}</label>
                  <span className="text-[9px] text-zinc-500 font-mono">IMAGE URL ADDRESS</span>
                </div>
                <input 
                  type="url" 
                  value={imageInput}
                  onChange={(e) => setImageInput(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-1 bg-white border border-zinc-400 focus:border-red-700 text-black text-xs outline-none font-mono"
                  required
                />
              </div>

              {/* PRESETS IMAGE SELECTOR WRAPPER */}
              <div className="bg-white p-2.5 border border-zinc-300">
                <span className="text-[10px] font-bold text-zinc-700 block mb-1.5 flex items-center gap-1">
                  <ImageIcon className="w-3.5 h-3.5 text-red-700" />
                  <span className="font-serif">{TRANSLATIONS[lang].presetsTitle}</span>
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {CATEGORY_PRESETS[categoryInput]?.map((url, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => selectPresetImage(url)}
                      className={`relative h-12 rounded overflow-hidden border-2 transition-all cursor-pointer ${
                        imageInput === url ? "border-red-700 scale-95 shadow-sm" : "border-transparent hover:scale-105"
                      }`}
                    >
                      <img src={url} alt="Preset thumbnail" className="w-full h-full object-cover" />
                      {imageInput === url && (
                        <span className="absolute inset-0 bg-red-700/30 flex items-center justify-center">
                          <Check className="w-4 h-4 text-red-700 font-bold" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* INPUT: News Description (Urdu) */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-zinc-800 font-serif">
                  {TRANSLATIONS[lang].detailsUr}
                </label>
                <textarea 
                  rows={3}
                  value={descriptionUrInput}
                  onChange={(e) => setDescriptionUrInput(e.target.value)}
                  placeholder={TRANSLATIONS[lang].detailsPlaceholderUr}
                  className="w-full px-3 py-1.5 bg-white border border-zinc-400 focus:border-red-700 text-black text-xs outline-none transition leading-relaxed font-serif"
                  required
                ></textarea>
              </div>

              {/* INPUT: News Description (English - Optional) */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-zinc-800 font-serif">
                  {TRANSLATIONS[lang].detailsEn}
                </label>
                <textarea 
                  rows={2}
                  value={descriptionEnInput}
                  onChange={(e) => setDescriptionEnInput(e.target.value)}
                  placeholder={TRANSLATIONS[lang].detailsPlaceholderEn}
                  className="w-full px-3 py-1.5 bg-white border border-zinc-400 focus:border-red-700 text-black text-xs outline-none transition leading-relaxed font-serif"
                ></textarea>
              </div>

              {/* ACTION BUTTONS ROW */}
              <div className="flex gap-2.5 mt-2">
                
                {/* Submit action */}
                <button 
                  type="submit"
                  className="flex-grow bg-red-700 hover:bg-red-805 text-white font-serif font-black py-2 px-4 border border-black shadow hover:scale-[1.01] transition-all text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {editingId ? TRANSLATIONS[lang].saveChanges : TRANSLATIONS[lang].publishNews}
                </button>

                {/* Cancel state if editing */}
                {editingId && (
                  <button 
                    type="button"
                    onClick={handleCancelEdit}
                    className="bg-black text-white font-serif font-semibold px-4 rounded hover:bg-zinc-800 transition-all text-xs flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    <span>{TRANSLATIONS[lang].cancel}</span>
                  </button>
                )}

              </div>

            </form>
          </section>

        </div>

        {/* COLUMN 3: DIRECTORIES & TELEMETRY CHARTS (RIGHT SIDEBAR - 3 SPANS ON DESKTOP) */}
        <div className="lg:col-span-3 border-l border-zinc-200 pl-4 flex flex-col gap-6 self-stretch" id="right-widgets-column">
          
          {/* WIDGET 1: POPULAR NEWS DIRECTORY GRID AS SHOWN IN SCREENSHOT */}
          <div>
            <div className="border-b-4 border-black pb-1 mb-2">
              <h2 className="font-serif font-black text-base text-black tracking-tight uppercase">
                POPULAR NEWS
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs" id="popular-directory-grid">
              <button 
                onClick={() => { setCurrentCategory("tech"); }} 
                className="py-2 px-2 text-left hover:bg-red-50 hover:text-red-700 border-b border-zinc-200 font-extrabold uppercase cursor-pointer"
              >
                Applications
              </button>
              <button 
                onClick={() => { setCurrentCategory("sports"); }} 
                className="py-2 px-2 text-left hover:bg-red-50 hover:text-red-700 border-b border-zinc-200 font-extrabold uppercase cursor-pointer"
              >
                Sports
              </button>
              <button 
                onClick={() => { setCurrentCategory("tech"); }} 
                className="py-2 px-2 text-left hover:bg-red-50 hover:text-red-700 border-b border-zinc-200 font-extrabold uppercase cursor-pointer"
              >
                Computers
              </button>
              <button 
                onClick={() => { setCurrentCategory("tech"); }} 
                className="py-2 px-2 text-left hover:bg-red-50 hover:text-red-700 border-b border-zinc-200 font-extrabold uppercase cursor-pointer"
              >
                Mobiles
              </button>
              <button 
                onClick={() => { setCurrentCategory("world"); }} 
                className="py-2 px-2 text-left hover:bg-red-50 hover:text-red-700 border-b border-zinc-200 font-extrabold uppercase cursor-pointer"
              >
                Privacy
              </button>
              <button 
                onClick={() => { setCurrentCategory("tech"); }} 
                className="py-2 px-2 text-left hover:bg-red-50 hover:text-red-700 border-b border-zinc-200 font-extrabold uppercase cursor-pointer"
              >
                Laptops
              </button>
              <button 
                onClick={() => { setCurrentCategory("entertainment"); }} 
                className="py-2 px-2 text-left hover:bg-red-50 hover:text-red-700 border-b border-zinc-200 font-extrabold uppercase cursor-pointer"
              >
                Hardware
              </button>
              <button 
                onClick={() => { setCurrentCategory("entertainment"); }} 
                className="py-2 px-2 text-left hover:bg-red-50 hover:text-red-700 border-b border-zinc-200 font-extrabold uppercase cursor-pointer"
              >
                Entertainment
              </button>
              <button 
                onClick={() => { setCurrentCategory("tech"); }} 
                className="py-2 px-2 text-left hover:bg-red-50 hover:text-red-700 border-b border-zinc-200 font-extrabold uppercase cursor-pointer"
              >
                Software
              </button>
              <button 
                onClick={() => { setCurrentCategory("world"); }} 
                className="py-2 px-2 text-left hover:bg-red-50 hover:text-red-700 border-b border-zinc-200 font-extrabold uppercase cursor-pointer"
              >
                Web Design
              </button>
            </div>
          </div>

          {/* WIDGET 2: TRENDING FORMS / SEARCH QUICK LINKS FROM SCREENSHOT */}
          <div>
            <div className="border-b-4 border-black pb-1 mb-2">
              <h2 className="font-serif font-black text-sm text-black tracking-tight uppercase">
                TRENDING FORMS
              </h2>
            </div>

            <div className="flex flex-col gap-1.5 text-xs font-serif" id="trending-forms-list">
              <div 
                onClick={() => setSearchQuery("A.I")}
                className="flex justify-between items-center py-1 cursor-pointer hover:text-red-700 border-b border-zinc-100"
              >
                <span className="underline font-bold text-zinc-900">💻 Gemini A.I News</span>
                <span className="text-[10px] text-zinc-500 font-mono italic">92,215 readers</span>
              </div>
              <div 
                onClick={() => setSearchQuery("Pakistan")}
                className="flex justify-between items-center py-1 cursor-pointer hover:text-red-700 border-b border-zinc-100"
              >
                <span className="underline font-bold text-zinc-900">🇵🇰 Pakistan Digital</span>
                <span className="text-[10px] text-zinc-500 font-mono italic">75,560 reads</span>
              </div>
              <div 
                onClick={() => setSearchQuery("Mars")}
                className="flex justify-between items-center py-1 cursor-pointer hover:text-red-700 border-b border-zinc-100"
              >
                <span className="underline font-bold text-zinc-900">🚀 Mars Water Plan</span>
                <span className="text-[10px] text-zinc-500 font-mono italic">48,110 reads</span>
              </div>
              <div 
                onClick={() => setSearchQuery("Ramadan")}
                className="flex justify-between items-center py-1 cursor-pointer hover:text-red-700 border-b border-zinc-100"
              >
                <span className="underline font-bold text-zinc-900">🕌 Ramadan Prayers</span>
                <span className="text-[10px] text-zinc-500 font-mono italic">120,019 reads</span>
              </div>
            </div>
          </div>

          {/* WIDGET 3: LIVE STATISTICS WITH THE NEWSPAPER RETRO GRAPHS */}
          <div>
            <div className="border-b-4 border-black pb-1 mb-2">
              <h2 className="font-serif font-black text-sm text-black tracking-tight uppercase">
                PORTAL ENGAGEMENT
              </h2>
            </div>

            <div className="bg-[#faf9f5] border border-zinc-300 p-3" id="stats-dashboard">
              <h4 className="text-[11px] font-bold text-black border-b border-zinc-300 pb-1.5 mb-2 font-mono flex items-center justify-between">
                <span>{TRANSLATIONS[lang].portalStats}</span>
                <span className="w-2 h-2 bg-red-700 rounded-full animate-ping"></span>
              </h4>

              <div className="flex flex-col gap-2 text-xs text-zinc-800">
                <div className="flex justify-between items-center bg-white border border-zinc-200 p-2 text-[11px] mb-1">
                  <span className="font-semibold text-zinc-700">{TRANSLATIONS[lang].totalPublished}</span>
                  <span className="font-bold text-red-700 font-mono text-xs">{stats.total}</span>
                </div>

                {/* RECHARTS CHANNELS GRAPH */}
                <div className="bg-white border border-zinc-200 p-2 mt-2">
                  <span className="text-[10px] font-extrabold text-[#990000] block mb-2 text-left uppercase font-mono">
                    {TRANSLATIONS[lang].trendTitle}
                  </span>
                  {stats.total === 0 ? (
                    <div className="h-32 flex items-center justify-center text-zinc-400 text-[10px] font-mono">
                      NO DATABASE INDEXED
                    </div>
                  ) : (
                    <div className="w-full h-36" dir="ltr">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={chartData}
                          layout="vertical"
                          margin={{ top: 5, right: 5, left: -25, bottom: 5 }}
                        >
                          <XAxis type="number" hide />
                          <YAxis 
                            dataKey="name" 
                            type="category" 
                            tick={{ fill: '#4b5563', fontSize: 9, fontWeight: 'bold' }} 
                            axisLine={false}
                            tickLine={false}
                            width={60}
                          />
                          <Tooltip
                            cursor={{ fill: 'rgba(153, 0, 0, 0.05)' }}
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                return (
                                  <div className="bg-white border border-black p-1 text-[10px] shadow text-left">
                                    <span className="font-bold text-black">{payload[0].name}: </span>
                                    <span className="text-red-700 font-bold font-mono">{payload[0].value}</span>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Bar dataKey="newsCount" radius={[0, 2, 2, 0]} barSize={8}>
                            {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill="#990000" />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>

              </div>

              {/* Reset Defaults button */}
              <div className="mt-3 pt-2 border-t border-dashed border-zinc-300 text-center">
                <button 
                  onClick={handleResetToDefaults}
                  className="text-[9px] text-zinc-500 hover:text-red-700 underline capitalize transition-colors cursor-pointer"
                >
                  {TRANSLATIONS[lang].resetData}
                </button>
              </div>
            </div>
          </div>

          {/* EDITORIAL SIGNATURE & BIO WIDGET */}
          <footer className="border border-zinc-300 bg-white p-4 text-[10px] space-y-2 text-justify" id="footer-notes">
            <h4 className="font-serif font-black text-black text-xs border-b-2 border-red-700 pb-1 flex items-center gap-1">
              <span>{TRANSLATIONS[lang].title}</span>
            </h4>
            <p className="font-serif text-zinc-700 leading-normal">
              {TRANSLATIONS[lang].aboutText}
            </p>
            <p className="text-zinc-500 font-mono text-[8px] text-left pt-1.5 border-t border-zinc-200">
              Developed in Local Sandbox Environment © 2026 • EST. 1952
            </p>
          </footer>

        </div>

      </main>

    </div>
  );
}
