import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Filter, ArrowRight, X } from 'lucide-react';
import { doctors, categories } from '../data';
import { getDoctorTitleEn } from '../constants';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import SafeImage from '../components/SafeImage';
import SeoHead from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function DoctorsList() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = React.useState('');
  const activeCategory = searchParams.get('category') || 'all';

  const filteredDoctors = doctors
    .filter((dr) => {
      const matchesCategory =
        activeCategory === 'all' ||
        dr.category === activeCategory ||
        (dr.categories && dr.categories.includes(activeCategory)) ||
        (activeCategory === 'General Surgery' &&
          (dr.category === 'General Surgery' || dr.id === 'dr-riazul-alam')) ||
        (activeCategory === 'Cancer Surgery' &&
          (dr.category === 'Cancer Surgery' ||
            dr.id === 'dr-riazul-alam' ||
            dr.categoryBn.includes('অনকোলজি') ||
            dr.title.includes('ক্যান্সার'))) ||
        (activeCategory === 'Gastroenterology' &&
          (dr.category === 'Gastroenterology' ||
            dr.id === 'dr-imrul-hasan-chowdhury' ||
            dr.title.includes('গ্যাস্ট্রোএন্টারোলজি') ||
            (dr.subtitle && dr.subtitle.includes('গ্যাস্ট্রোএন্টারোলজি'))));

      const searchLower = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !searchLower ||
        dr.name.toLowerCase().includes(searchLower) ||
        dr.nameEn.toLowerCase().includes(searchLower) ||
        dr.categoryBn.toLowerCase().includes(searchLower) ||
        dr.category.toLowerCase().includes(searchLower) ||
        dr.title.toLowerCase().includes(searchLower);

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (a.category === 'Orthopedic' && b.category !== 'Orthopedic') return -1;
      if (a.category !== 'Orthopedic' && b.category === 'Orthopedic') return 1;
      return 0;
    });

  const activeCategoryObj = categories.find((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50/70 pb-20">
      <SeoHead
        title={`${activeCategoryObj && activeCategory !== 'all' ? activeCategoryObj.nameEn + ' Specialists' : 'Specialists & Doctors'} | Janasheba Hospital`}
        description={t(
          'জনসেবা হাসপাতাল ও ডায়াগনস্টিক সেন্টারের অর্থোপেডিক, নিউরোসার্জারি, গাইনি, জেনারেল সার্জারি ও মেডিসিন বিশেষজ্ঞ ডাক্তারদের তালিকা ও সময়সূচী।',
          'Directory of Orthopedic, Neuro Surgery, Gynecology, General Surgery, and Medicine specialist doctors at Janasheba Hospital, Mohammadpur, Dhaka.'
        )}
      />

      {/* Header */}
      <section className="bg-white border-b border-slate-200/80 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {t('আমাদের বিশেষজ্ঞ ডাক্তারগণ', 'Our Specialist Doctors')}
            </h1>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              {t(
                'আপনার প্রয়োজনীয় বিশেষজ্ঞ ডাক্তার খুঁজে নিন এবং সরাসরি অ্যাপয়েন্টমেন্টের জন্য যোগাযোগ করুন।',
                'Find the specialist doctor you need and book your appointment directly.'
              )}
            </p>
          </div>

          <div className="max-w-xl mx-auto relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              size={19}
            />
            <input
              type="text"
              aria-label={t('ডাক্তারের নাম বা বিভাগ দিয়ে খুঁজুন', 'Search by doctor name or department')}
              placeholder={t(
                'ডাক্তারের নাম বা বিভাগ দিয়ে খুঁজুন (যেমন: Orthopedic, আরিফ)...',
                'Search by doctor name or department (e.g. Orthopedic, Arif)...'
              )}
              className="w-full pl-11 pr-11 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label={t('অনুসন্ধান মুছুন', 'Clear search')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Category Filters */}
          <aside className="lg:w-64 shrink-0">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <Filter size={16} className="text-primary" />
                <span>{t('বিভাগ নির্বাচন করুন', 'Select Department')}</span>
              </div>

              <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible no-scrollbar pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() =>
                        cat.id === 'all'
                          ? setSearchParams({})
                          : setSearchParams({ category: cat.id })
                      }
                      className={cn(
                        'relative px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 text-left whitespace-nowrap shrink-0 active:scale-[0.98]',
                        isActive
                          ? 'text-white'
                          : 'bg-white text-slate-600 border border-slate-200/80 hover:border-primary/40 hover:text-slate-900'
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-doctor-category"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 bg-primary rounded-xl shadow-sm shadow-primary/25"
                        />
                      )}
                      <span className="relative z-10">{lang === 'en' ? cat.nameEn : cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Doctors Grid */}
          <div className="flex-1 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-slate-600 text-sm tabular-nums">
                {lang === 'en' ? (
                  <>
                    Showing <span className="font-bold text-slate-900">{filteredDoctors.length}</span> specialists
                  </>
                ) : (
                  <>
                    মোট <span className="font-bold text-slate-900">{filteredDoctors.length}</span> জন বিশেষজ্ঞ পাওয়া গেছে
                  </>
                )}
              </p>
              {(activeCategory !== 'all' || searchTerm) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setSearchParams({});
                  }}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  {t('ফিল্টার রিসেট করুন', 'Reset filters')}
                </button>
              )}
            </div>

            {filteredDoctors.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredDoctors.map((dr, index) => {
                  const drName = lang === 'en' ? dr.nameEn : dr.name;
                  const drTitle = lang === 'en' ? getDoctorTitleEn(dr.title, dr.category) : dr.title;

                  return (
                    <motion.article
                      key={dr.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, delay: Math.min(index * 0.03, 0.24) }}
                      className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-primary/35 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-200 flex flex-col"
                    >
                      <Link to={`/doctor/${dr.id}`} className="flex flex-col h-full">
                        <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-100">
                          <SafeImage
                            src={dr.image}
                            alt={`${drName} - ${lang === 'en' ? dr.category : dr.categoryBn}`}
                            fallbackLabel={drName}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                          />
                        </div>

                        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-1.5">
                            <div className="text-xs font-semibold text-primary flex items-center gap-1.5">
                              <span>{lang === 'en' ? dr.category : dr.categoryBn}</span>
                              {lang === 'bn' && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-slate-500">{dr.category}</span>
                                </>
                              )}
                            </div>
                            <h2 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors leading-snug">
                              {drName}
                            </h2>
                            <p className="text-secondary text-xs sm:text-sm font-semibold">
                              {drTitle}
                            </p>
                            <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed pt-1">
                              {dr.qualifications}
                            </p>
                          </div>

                          <div className="inline-flex items-center gap-2 text-primary font-bold text-sm pt-2.5 border-t border-slate-100">
                            <span>{t('বিস্তারিত জানুন', 'View Profile')}</span>
                            <ArrowRight
                              size={15}
                              className="transition-transform duration-200 group-hover:translate-x-1.5"
                            />
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white p-10 sm:p-12 rounded-2xl text-center border border-dashed border-slate-300 space-y-4">
                <p className="text-slate-600 font-medium">
                  {t('দুঃখিত, এই অনুসন্ধানে কোনো ডাক্তার পাওয়া যায়নি।', 'Sorry, no doctors matched your search.')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setSearchParams({});
                  }}
                  className="btn-secondary px-5 py-2.5 text-sm"
                >
                  {t('সকল ডাক্তার দেখুন', 'Show All Doctors')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
