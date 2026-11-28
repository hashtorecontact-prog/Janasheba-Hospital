import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Users,
  Award,
  CheckCircle,
  Activity,
  Brain,
  Baby,
  Stethoscope,
  ShieldAlert,
  HeartPulse,
  Pill,
  Droplets,
  Ear,
  ShieldCheck,
  FlaskConical,
  UserCheck,
  Building2,
  Phone,
} from 'lucide-react';
import { doctors, categories } from '../data';
import { stats, getDoctorTitleEn } from '../constants';
import Testimonials from '../components/Testimonials';
import SafeImage from '../components/SafeImage';
import SeoHead from '../components/SeoHead';
import AnimatedCounter from '../components/AnimatedCounter';
import { useLanguage } from '../context/LanguageContext';

const statIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Clock,
  Users,
  Award,
  CheckCircle,
};

const categoryIconMap: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  Orthopedic: Activity,
  'Neuro Surgery': Brain,
  'Gyne & Obs': Baby,
  'General Surgery': Stethoscope,
  'Cancer Surgery': ShieldAlert,
  Gastroenterology: HeartPulse,
  Medicine: Pill,
  'Kidney & Urology': Droplets,
  ENT: Ear,
};

interface DoctorCardProps {
  dr: (typeof doctors)[0];
  index: number;
  isMobile?: boolean;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ dr, index, isMobile = false }) => {
  const { lang, t } = useLanguage();
  const drName = lang === 'en' ? dr.nameEn : dr.name;
  const drCategory = lang === 'en' ? dr.category : dr.categoryBn;
  const drTitle = lang === 'en' ? getDoctorTitleEn(dr.title, dr.category) : dr.title;

  return (
    <motion.article
      initial={!isMobile ? { opacity: 0, y: 18 } : undefined}
      whileInView={!isMobile ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.3) }}
      className={`group bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200/80 hover:border-primary/35 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-200 flex flex-col ${
        isMobile ? 'w-[228px] sm:w-[270px] shrink-0 snap-start' : 'h-full'
      }`}
    >
      <Link to={`/doctor/${dr.id}`} className="flex flex-col h-full">
        <div className={`relative ${isMobile ? 'h-44 sm:h-52' : 'h-72'} overflow-hidden bg-slate-100`}>
          <SafeImage
            src={dr.image}
            alt={`${drName} - ${drCategory}`}
            fallbackLabel={drName}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          />
        </div>

        <div className={`${isMobile ? 'p-3.5 sm:p-5 gap-3' : 'p-6 gap-4'} flex-1 flex flex-col justify-between`}>
          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-primary">
              <span className="truncate">{drCategory}</span>
            </div>
            <h3 className={`${isMobile ? 'text-base sm:text-lg' : 'text-lg'} font-bold text-slate-900 group-hover:text-primary transition-colors leading-snug`}>
              {drName}
            </h3>
            <p className="text-secondary text-xs sm:text-sm font-semibold line-clamp-1">{drTitle}</p>
            <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed pt-0.5">
              {dr.qualifications}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-primary font-bold text-sm pt-2 border-t border-slate-100">
            <span>{t('প্রোফাইল ও সময়সূচী', 'Profile & Schedule')}</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1.5"
            />
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default function Home() {
  const { lang, t } = useLanguage();
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const deptSliderRef = React.useRef<HTMLDivElement>(null);
  const pauseUntilRef = React.useRef<number>(0);
  const deptPauseUntilRef = React.useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const homepageDoctorIds = [
    'dr-arif-anwar',
    'dr-alauddin',
    'dr-miraj-uddin-molla',
    'dr-ibrahim-miya',
    'dr-arif-reza',
    'dr-shammi-nasrin',
    'dr-abdullah-al-mahmud',
    'dr-riazul-alam',
    'dr-imrul-hasan-chowdhury',
  ];

  const featuredDoctors = homepageDoctorIds
    .map((id) => doctors.find((dr) => dr.id === id))
    .filter((dr): dr is (typeof doctors)[0] => !!dr);

  const pauseAutoScroll = (ms = 2200) => {
    pauseUntilRef.current = performance.now() + ms;
  };

  const pauseDeptAutoScroll = (ms = 2200) => {
    deptPauseUntilRef.current = performance.now() + ms;
  };

  const specialtyCategories = React.useMemo(
    () => categories.filter((c) => c.id !== 'all'),
    []
  );

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    let frameId = 0;
    let lastTime = performance.now();
    let doctorScroll = sliderRef.current?.scrollLeft ?? 0;
    let deptScroll = deptSliderRef.current?.scrollLeft ?? 0;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const docEl = sliderRef.current;
      if (docEl && docEl.scrollWidth > docEl.clientWidth + 10) {
        if (now >= pauseUntilRef.current) {
          const halfWidth = docEl.scrollWidth / 2;
          doctorScroll += 44 * dt;
          if (doctorScroll >= halfWidth) {
            doctorScroll -= halfWidth;
          }
          docEl.scrollLeft = doctorScroll;
        } else {
          doctorScroll = docEl.scrollLeft;
        }
      }

      const deptEl = deptSliderRef.current;
      if (deptEl && deptEl.scrollWidth > deptEl.clientWidth + 10) {
        if (now >= deptPauseUntilRef.current) {
          const halfWidth = deptEl.scrollWidth / 2;
          deptScroll += 38 * dt;
          if (deptScroll >= halfWidth) {
            deptScroll -= halfWidth;
          }
          deptEl.scrollLeft = deptScroll;
        } else {
          deptScroll = deptEl.scrollLeft;
        }
      }

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReducedMotion]);

  const scrollSlider = (direction: 'left' | 'right') => {
    const el = sliderRef.current;
    if (!el) return;
    pauseAutoScroll(2600);
    const halfWidth = el.scrollWidth / 2;
    if (direction === 'left' && el.scrollLeft < 20) {
      el.scrollLeft = halfWidth;
    }
    const distance = direction === 'left' ? -244 : 244;
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <div className="space-y-14 md:space-y-20 pb-16">
      <SeoHead
        title="Janasheba Hospital & Diagnostic Center | Mohammadpur, Dhaka"
        description={t(
          'জনসেবা হাসপাতাল ও ডায়াগনস্টিক সেন্টার (JH&DC), বাবর রোড, মোহাম্মদপুর, ঢাকা। ২৪/৭ জরুরি সেবা, বিশেষজ্ঞ ডাক্তার, আইসিইউ ও আধুনিক ল্যাব টেস্ট।',
          'Janasheba Hospital & Diagnostic Center (JH&DC), Babar Road, Mohammadpur, Dhaka. 24/7 emergency care, specialist doctors, ICU, and modern pathology lab tests.'
        )}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-50/70 via-white to-white pt-10 pb-12 md:py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="text-xs sm:text-sm font-semibold text-secondary flex flex-wrap items-center gap-2">
                <span>{t('বাবর রোড, মোহাম্মদপুর, ঢাকা', 'Babar Road, Mohammadpur, Dhaka')}</span>
                <span aria-hidden="true">·</span>
                <span>{t('২৪/৭ জরুরি ও আইসিইউ সেবা', '24/7 Emergency & ICU Care')}</span>
              </p>

              <h1 className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold text-slate-900 leading-[1.15] tracking-tight">
                {t('জনসেবা হাসপাতাল এন্ড', 'Janasheba Hospital &' )}{' '}
                <span className="text-primary">
                  {t('ডায়াগনস্টিক সেন্টার', 'Diagnostic Center')}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {t(
                  'অর্থোপেডিক সার্জারি, নিউরোসার্জারি, জেনারেল সার্জারি, স্ত্রীরোগ ও আধুনিক ডায়াগনস্টিক সেবার একটি নির্ভরযোগ্য চিকিৎসাকেন্দ্র। অভিজ্ঞ বিশেষজ্ঞ চিকিৎসক ও ২৪ ঘণ্টা জরুরি সেবা আপনার পাশে।',
                  'A trusted healthcare center for Orthopedic Surgery, Neuro Surgery, General Surgery, Gynecology, and modern diagnostics. Experienced specialists and 24/7 emergency care by your side.'
                )}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  to="/doctors"
                  className="group btn-primary px-7 py-3.5 text-sm sm:text-base"
                >
                  <span>{t('বিশেষজ্ঞ ডাক্তার খুঁজুন', 'Find Specialist Doctors')}</span>
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
                <a
                  href="tel:01307225587"
                  className="btn-secondary px-7 py-3.5 text-sm sm:text-base tabular-nums"
                >
                  <Phone size={17} className="text-primary" />
                  <span>{t('কল করুন: 01307-225587', 'Call: 01307-225587')}</span>
                </a>
              </div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl shadow-slate-900/10 border border-slate-200/80 bg-white max-w-[280px] sm:max-w-sm lg:max-w-md mx-auto lg:ml-auto">
                <SafeImage
                  src="https://lh3.googleusercontent.com/d/1v-fXCxZfyRfc7FoAfZdEsL9-TS0Qjdlb"
                  alt={t(
                    'জনসেবা হাসপাতাল এন্ড ডায়াগনস্টিক সেন্টার ভবন, মোহাম্মদপুর',
                    'Janasheba Hospital & Diagnostic Center Building, Mohammadpur'
                  )}
                  fallbackLabel="Janasheba Hospital & Diagnostic Center"
                  loading="eager"
                  className="w-full h-auto object-cover aspect-[4/3.6] sm:aspect-[4/4.5]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-4 sm:p-6 text-white">
                  <p className="text-[11px] sm:text-xs font-medium text-slate-200">
                    {t('১৬/১৯ সি, ব্লক-বি, বাবর রোড, মোহাম্মদপুর', '16/19 C, Block-B, Babar Road, Mohammadpur')}
                  </p>
                  <p className="text-xs sm:text-base font-bold mt-0.5">
                    {t('আপনার সুস্থতা, আমাদের অঙ্গীকার', 'Your Wellness, Our Commitment')}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats KPI Strip */}
      <section aria-label={t('হাসপাতালের অর্জন ও পরিসংখ্যান', 'Hospital Statistics')} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-slate-50/90 p-5 sm:p-8 rounded-2xl border border-slate-200/80">
          {stats.map((stat, index) => {
            const Icon = statIconMap[stat.icon] || Award;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
                className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4 p-3 rounded-xl bg-white border border-slate-100"
              >
                <div className="w-11 h-11 bg-primary/8 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums">
                    <AnimatedCounter value={lang === 'en' ? stat.valueEn : stat.value} />
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 font-medium">
                    {lang === 'en' ? stat.labelEn : stat.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Specialties Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-secondary">
              {t('বিশেষায়িত চিকিৎসাসেবা', 'Specialized Care')}
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
              {t('আমাদের বিশেষজ্ঞ বিভাগসমূহ', 'Our Specialist Departments')}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {t(
                'আপনার প্রয়োজনীয় বিশেষজ্ঞ ডাক্তার খুঁজে পেতে নিচের বিভাগগুলো থেকে নির্বাচন করুন।',
                'Select a medical department below to find the right specialist doctor.'
              )}
            </p>
          </div>
          <Link
            to="/doctors"
            className="group inline-flex items-center gap-2 text-primary font-bold text-sm whitespace-nowrap shrink-0 hover:text-primary-dark transition-colors"
          >
            <span>{t('সকল বিভাগ দেখুন', 'View All Departments')}</span>
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-5">
          {specialtyCategories.map((cat, index) => {
            const Icon = categoryIconMap[cat.id] || Stethoscope;

            return (
              <Link
                key={cat.id}
                to={`/doctors?category=${encodeURIComponent(cat.id)}`}
                className="group block min-w-0"
              >
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="h-full bg-white p-5 lg:p-6 rounded-2xl border border-slate-200/80 hover:border-primary/40 hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-1 active:scale-[0.98] transition-all duration-200 flex items-center gap-4 overflow-hidden"
                >
                  <div className="w-12 h-12 bg-slate-50 text-primary rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                  <div className="w-full min-w-0">
                    <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors text-base leading-snug break-words">
                      {lang === 'en' ? cat.nameEn : cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {lang === 'en' ? cat.name : cat.nameEn}
                    </p>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Mobile Auto-Sliding Carousel (2 visible at a time) */}
        <div
          ref={deptSliderRef}
          onTouchStart={() => pauseDeptAutoScroll(4000)}
          onTouchEnd={() => pauseDeptAutoScroll(1800)}
          onMouseEnter={() => pauseDeptAutoScroll(3000)}
          onMouseLeave={() => pauseDeptAutoScroll(600)}
          className="md:hidden flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4"
        >
          {[...specialtyCategories, ...specialtyCategories].map((cat, index) => {
            const Icon = categoryIconMap[cat.id] || Stethoscope;

            return (
              <Link
                key={`${cat.id}-${index}`}
                to={`/doctors?category=${encodeURIComponent(cat.id)}`}
                className="group block w-[calc(50%-6px)] shrink-0"
              >
                <div className="h-full bg-white p-3.5 rounded-xl border border-slate-200/80 active:scale-[0.98] transition-transform duration-150 flex flex-col items-start text-left gap-2.5 overflow-hidden">
                  <div className="w-9 h-9 bg-slate-50 text-primary rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                    <Icon size={19} strokeWidth={1.75} />
                  </div>
                  <div className="w-full min-w-0">
                    <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors text-[13px] leading-snug break-words">
                      {lang === 'en' ? cat.nameEn : cat.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {lang === 'en' ? cat.name : cat.nameEn}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="bg-slate-50/80 py-12 md:py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-secondary">
                {t('অভিজ্ঞ চিকিৎসক প্যানেল', 'Experienced Consultants')}
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
                {t('আমাদের বিশেষজ্ঞ ডাক্তারগণ', 'Our Specialist Doctors')}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                {t(
                  'দেশের খ্যাতনামা মেডিকেল কলেজ ও হাসপাতালের অভিজ্ঞ কনসালটেন্টবৃন্দ।',
                  'Senior consultants from leading medical colleges and hospitals across Bangladesh.'
                )}
              </p>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <div className="flex md:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollSlider('left')}
                  aria-label={t('পূর্ববর্তী ডাক্তার', 'Previous doctor')}
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 active:scale-95 transition-transform"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollSlider('right')}
                  aria-label={t('পরবর্তী ডাক্তার', 'Next doctor')}
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 active:scale-95 transition-transform"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <Link to="/doctors" className="group btn-secondary px-4 py-2 text-sm">
                <span>{t('সব ডাক্তার দেখুন', 'View All Doctors')}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredDoctors.map((dr, index) => (
              <DoctorCard key={dr.id} dr={dr} index={index} />
            ))}
          </div>

          {/* Mobile Auto-Scrolling Touch Carousel */}
          <div
            ref={sliderRef}
            onTouchStart={() => pauseAutoScroll(4000)}
            onTouchEnd={() => pauseAutoScroll(1800)}
            onMouseEnter={() => pauseAutoScroll(3000)}
            onMouseLeave={() => pauseAutoScroll(600)}
            className="md:hidden flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4"
          >
            {[...featuredDoctors, ...featuredDoctors].map((dr, index) => (
              <DoctorCard key={`${dr.id}-${index}`} dr={dr} index={index} isMobile />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-lg shadow-slate-900/5 bg-white">
              <SafeImage
                src="https://lh3.googleusercontent.com/d/1v-fXCxZfyRfc7FoAfZdEsL9-TS0Qjdlb"
                alt={t('জনসেবা হাসপাতাল আধুনিক চিকিৎসা পরিবেশ', 'Janasheba Hospital Modern Care Environment')}
                fallbackLabel="JH&DC Hospital Facility"
                className="w-full h-auto object-cover aspect-[4/4.2]"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-5 bg-white p-4 sm:p-5 rounded-2xl shadow-lg border border-slate-200/80 max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">
                    {t('নিরাপদ ও নির্ভরযোগ্য', 'Safe & Reliable')}
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {t(
                      'প্রতিটি রোগীর সর্বোচ্চ মানের সেবা নিশ্চিত করা হয়।',
                      'Highest quality care ensured for every patient.'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-secondary">
                {t('কেন জনসেবা হাসপাতাল বেছে নেবেন', 'Why Choose Janasheba Hospital')}
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                {t('সাশ্রয়ী মূল্যে আধুনিক ও বিশ্বস্ত', 'Modern & Trusted')}{' '}
                <span className="text-secondary">
                  {t('স্বাস্থ্যসেবা', 'Healthcare at Affordable Cost')}
                </span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {t(
                  'জনসেবা হাসপাতাল এন্ড ডায়াগনস্টিক সেন্টার আধুনিক যন্ত্রপাতি এবং অভিজ্ঞ বিশেষজ্ঞ ডাক্তারদের সমন্বয়ে গঠিত। আমাদের লক্ষ্য হলো সাশ্রয়ী খরচে নির্ভুল রোগ নির্ণয় ও উন্নত চিকিৎসা সেবা নিশ্চিত করা।',
                  'Janasheba Hospital & Diagnostic Center combines modern medical equipment with experienced specialists to provide accurate diagnosis and compassionate care at accessible costs.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: t('আধুনিক প্যাথলজি ল্যাব', 'Modern Pathology Lab'),
                  desc: t(
                    'নির্ভুল রিপোর্টের জন্য স্বয়ংক্রিয় ডায়াগনস্টিক মেশিন',
                    'Automated diagnostic analyzers for accurate test reports'
                  ),
                  icon: FlaskConical,
                },
                {
                  title: t('অভিজ্ঞ ও দক্ষ নার্সিং টিম', 'Experienced Nursing Team'),
                  desc: t(
                    '২৪ ঘণ্টা সার্বক্ষণিক রোগী পরিচর্যা ও পর্যবেক্ষণ',
                    '24/7 dedicated patient care and clinical monitoring'
                  ),
                  icon: UserCheck,
                },
                {
                  title: t('সফল সার্জারি ও আইসিইউ', 'Advanced Surgery & ICU'),
                  desc: t(
                    'C-ARM ওটি ও ভেন্টিলেটরসহ পূর্ণাঙ্গ আইসিইউ সুবিধা',
                    'C-ARM Operation Theater and ventilator-equipped ICU'
                  ),
                  icon: Stethoscope,
                },
                {
                  title: t('পরিচ্ছন্ন ও স্বাস্থ্যকর পরিবেশ', 'Clean & Hygienic Wards'),
                  desc: t(
                    'রোগী ও স্বজনদের জন্য আরামদায়ক ও জীবাণুমুক্ত ওয়ার্ড',
                    'Comfortable, sanitized environment for patients and families'
                  ),
                  icon: Building2,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/70"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-primary flex items-center justify-center shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link to="/services" className="group btn-emerald px-6 py-3 text-sm sm:text-base">
                <span>
                  {t('আমাদের চিকিৎসা ও ল্যাব সুবিধা দেখুন', 'Explore Services & Lab Facilities')}
                </span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
