import { motion } from 'motion/react';
import { stats } from '../constants';
import { Target, Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SafeImage from '../components/SafeImage';
import SeoHead from '../components/SeoHead';
import AnimatedCounter from '../components/AnimatedCounter';
import { useLanguage } from '../context/LanguageContext';

export default function AboutUs() {
  const { lang, t } = useLanguage();

  return (
    <div className="pb-20">
      <SeoHead
        title="About Us | Janasheba Hospital & Diagnostic Center (JH&DC)"
        description={t(
          'মোহাম্মদপুর, ঢাকার শীর্ষস্থানীয় স্বাস্থ্যসেবা প্রতিষ্ঠান জনসেবা হাসপাতাল এন্ড ডায়াগনস্টিক সেন্টারের ইতিহাস, লক্ষ্য ও ভিশন।',
          'Learn about Janasheba Hospital & Diagnostic Center (JH&DC) in Mohammadpur, Dhaka — our history, mission, and vision.'
        )}
      />

      {/* Hero */}
      <section className="bg-primary py-16 sm:py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <SafeImage
            src="https://lh3.googleusercontent.com/d/122_qV81IJ3J1T3G6sP4QqPnYTzTAIcnT"
            alt={t('জনসেবা হাসপাতাল', 'Janasheba Hospital')}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold"
          >
            {t('আমাদের', 'About')} <span className="text-emerald-300">{t('সম্পর্কে', 'Us')}</span>
          </motion.h1>
          <p className="text-blue-100 max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed">
            {t(
              'জনসেবা হাসপাতাল এন্ড ডায়াগনস্টিক সেন্টার (JH&DC) — মানবিক সেবা ও আধুনিক চিকিৎসার বিশ্বস্ত ঠিকানা।',
              'Janasheba Hospital & Diagnostic Center (JH&DC) — trusted destination for compassionate and modern healthcare.'
            )}
          </p>
        </div>
      </section>

      {/* History */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-secondary">
                {t('প্রতিষ্ঠানের পরিচিতি', 'Institutional Profile')}
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                {t(
                  'জনসেবা হাসপাতাল এন্ড ডায়াগনস্টিক সেন্টার',
                  'Janasheba Hospital & Diagnostic Center'
                )}
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {t(
                  'জনসেবা হাসপাতাল ও ডায়াগনস্টিক সেন্টার (JH&DC) একটি শীর্ষস্থানীয় স্বাস্থ্যসেবা প্রদানকারী প্রতিষ্ঠান যা ১৬/১৯ সি, ব্লক-বি, বাবর রোড, মোহাম্মদপুর, ঢাকা-১২০৭-এ অবস্থিত। আমাদের হাসপাতাল অর্থোপেডিক সার্জারি, নিউরোসার্জারি, জেনারেল সার্জারি এবং স্ত্রী রোগ সংক্রান্ত চিকিৎসা সহ উন্নত চিকিৎসা পরিষেবা প্রদানের জন্য সর্বদা প্রস্তুত।',
                  'Janasheba Hospital & Diagnostic Center (JH&DC) is a premier healthcare institution located at 16/19 C, Block-B, Babar Road, Mohammadpur, Dhaka-1207. Our hospital provides specialized care across Orthopedic Surgery, Neuro Surgery, General Surgery, Gynecology & Obstetrics, and modern diagnostics.'
                )}
              </p>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {t(
                  'আমরা আমাদের প্রতিশ্রুতিবদ্ধ চিকিৎসক দল, অত্যাধুনিক সুযোগ-সুবিধা এবং ব্যক্তিগতকৃত রোগীর যত্নের জন্য গর্বিত। JH&DC-তে আমরা ব্যতিক্রমী স্বাস্থ্যসেবা প্রদানের মাধ্যমে রোগীদের দ্রুত সুস্থতায় ভূমিকা রাখতে প্রতিশ্রুতিবদ্ধ।',
                  'We take pride in our dedicated team of consultants, modern clinical facilities, and personalized patient attention focused on safe and timely recovery.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-primary tabular-nums">
                    <AnimatedCounter value={lang === 'en' ? stat.valueEn : stat.value} />
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 font-medium">
                    {lang === 'en' ? stat.labelEn : stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link to="/doctors" className="group btn-primary px-6 py-3 text-sm sm:text-base">
                <span>{t('আমাদের ডাক্তারদের দেখুন', 'Meet Our Doctors')}</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-xl bg-white">
              <SafeImage
                src="https://lh3.googleusercontent.com/d/1v-fXCxZfyRfc7FoAfZdEsL9-TS0Qjdlb"
                alt={t('জনসেবা হাসপাতাল ভবন, মোহাম্মদপুর', 'Janasheba Hospital Building, Mohammadpur')}
                fallbackLabel="Janasheba Hospital Building"
                className="w-full h-auto object-cover aspect-[4/4.5]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-slate-50/80 py-14 sm:py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 space-y-4">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                <Target size={26} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {t('আমাদের লক্ষ্য', 'Our Mission')}
              </h3>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                {t(
                  'আমরা আমাদের রোগীদের জন্য সর্বাত্মক ডায়াগনসিস ও চিকিৎসা সেবা প্রদানে প্রতিশ্রুতিবদ্ধ। আমাদের বিশেষজ্ঞ চিকিৎসক দল ও আধুনিক যন্ত্রপাতি নিশ্চিত করে যে প্রতিটি রোগী সর্বোচ্চ মানের সেবা পান।',
                  'We are committed to delivering comprehensive diagnostic and clinical care. Our specialist doctors and modern equipment ensure every patient receives attentive, high-standard treatment.'
                )}
              </p>
            </div>

            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 space-y-4">
              <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center">
                <Eye size={26} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {t('আমাদের ভিশন', 'Our Vision')}
              </h3>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                {t(
                  'জটিল সার্জারি হোক বা একটি সাধারণ চেক-আপ, আমরা স্বাস্থ্যসেবায় উৎকর্ষ প্রদানের জন্য সর্বদা নিবেদিত। আমাদের লক্ষ্য হলো বাংলাদেশের স্বাস্থ্যসেবা খাতে একটি নির্ভরযোগ্য নাম হয়ে ওঠা।',
                  'Whether complex surgery or a routine health check-up, we strive for excellence in every procedure and aim to be one of Bangladesh’s most trusted healthcare names.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
