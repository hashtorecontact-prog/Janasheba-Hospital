import React from 'react';
import { motion } from 'motion/react';
import { services, labTests } from '../constants';
import { CheckCircle2, FlaskConical, Activity, Phone, Search, X } from 'lucide-react';
import SafeImage from '../components/SafeImage';
import SeoHead from '../components/SeoHead';
import servicesHeroImg from '../assets/images/services_diagnostic_hero_1794848943437.jpg';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();
  const [testQuery, setTestQuery] = React.useState('');

  const filteredTests = labTests.filter((test) =>
    test.toLowerCase().includes(testQuery.trim().toLowerCase())
  );

  return (
    <div className="pb-20">
      <SeoHead
        title="Services & Diagnostic Lab | Janasheba Hospital & Diagnostic Center"
        description={t(
          'C-ARM OT, ICU ভেন্টিলেটর, আধুনিক অপারেশন থিয়েটার এবং সকল প্রকার প্যাথলজি ও হরমোন ল্যাব টেস্ট সুবিধা মোহাম্মদপুর ঢাকায়।',
          'C-ARM OT, ventilator-equipped ICU, modern operation theaters, and complete pathology & hormone lab tests in Mohammadpur, Dhaka.'
        )}
      />

      {/* Hero */}
      <section className="bg-slate-900 py-16 sm:py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <SafeImage
            src={servicesHeroImg}
            alt={t('জনসেবা হাসপাতাল ডায়াগনস্টিক ল্যাব ও ইমেজিং ইউনিট', 'Janasheba Hospital Diagnostic Lab & Imaging Suite')}
            fallbackLabel="Diagnostic Suite"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/60 to-slate-900/75" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-5">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold"
          >
            {t('আমাদের আধুনিক', 'Our Modern')}{' '}
            <span className="text-emerald-400">
              {t('চিকিৎসা ও ডায়াগনস্টিক ব্যবস্থা', 'Medical & Diagnostic Services')}
            </span>
          </motion.h1>
          <p className="text-slate-200 max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed">
            {t(
              'সর্বাধুনিক চিকিৎসা প্রযুক্তি এবং অভিজ্ঞ টেকনিশিয়ানদের মাধ্যমে নির্ভুল ডায়াগনস্টিক ও সার্জিক্যাল সেবা।',
              'Accurate diagnostic testing and surgical care powered by modern medical equipment and experienced technicians.'
            )}
          </p>
        </div>
      </section>

      {/* Facilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-secondary">
            {t('হাসপাতাল প্রযুক্তি', 'Hospital Technology')}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
            {t('আধুনিক যন্ত্রপাতি ও ওটি সুবিধা', 'Modern Equipment & OT Facilities')}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            {t(
              'আমাদের হাসপাতালে বিদ্যমান উন্নত অপারেশন থিয়েটার ও লাইফ-সাপোর্ট ব্যবস্থা।',
              'Advanced operation theaters and life-support infrastructure available at our facility.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-primary/35 hover:shadow-lg transition-all duration-200"
            >
              <div className="h-56 sm:h-64 overflow-hidden bg-slate-100">
                <SafeImage
                  src={service.image}
                  alt={service.title}
                  fallbackLabel={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Lab Tests */}
      <section className="bg-slate-50/80 py-14 sm:py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-primary flex items-center gap-2">
                  <FlaskConical size={15} />
                  <span>{t('প্যাথলজি ও ডায়াগনস্টিক সেবা', 'Pathology & Diagnostics')}</span>
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                  {t('ল্যাব টেস্ট সমূহ', 'Available Lab Tests')}
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {t(
                    'আমাদের ল্যাবে অভিজ্ঞ প্যাথলজিস্টদের তত্ত্বাবধানে সকল প্রকার রক্ত, হরমোন ও ইউরিন পরীক্ষা অত্যন্ত সতর্কতার সাথে সম্পন্ন করা হয়।',
                    'All blood, hormone, and urine tests are conducted under experienced pathologists with strict quality control.'
                  )}
                </p>
              </div>

              {/* Lab Test Quick Filter */}
              <div className="relative max-w-md">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="text"
                  aria-label={t('ল্যাব টেস্ট খুঁজুন', 'Search lab tests')}
                  placeholder={t(
                    'টেস্টের নাম লিখুন (যেমন: CBC, HbA1C, Lipid)...',
                    'Search test name (e.g. CBC, HbA1C, Lipid)...'
                  )}
                  value={testQuery}
                  onChange={(e) => setTestQuery(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
                {testQuery && (
                  <button
                    type="button"
                    onClick={() => setTestQuery('')}
                    aria-label={t('মুছুন', 'Clear')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 flex items-center justify-center"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {filteredTests.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredTests.map((test) => (
                    <div
                      key={test}
                      className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-slate-200/80"
                    >
                      <CheckCircle2 className="text-secondary shrink-0" size={18} />
                      <span className="text-sm font-semibold text-slate-800">{test}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500 py-4">
                  {t(
                    'এই নামে তালিকাভুক্ত কোনো টেস্ট পাওয়া যায়নি। বিস্তারিত জানতে হটলাইনে কল করুন।',
                    'No listed test matched your query. Please call our hotline for full test availability.'
                  )}
                </p>
              )}

              <div className="pt-2">
                <a href="tel:01307225587" className="btn-primary px-6 py-3.5 text-sm sm:text-base tabular-nums">
                  <Phone size={17} />
                  <span>{t('টেস্টের তথ্য ও বুকিং: 01307-225587', 'Lab Inquiry & Booking: 01307-225587')}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-lg bg-white">
                <SafeImage
                  src="https://lh3.googleusercontent.com/d/1YZcv9OOi-s-Y3A3kQM1u_1YtD0g7Owxo"
                  alt={t('জনসেবা হাসপাতাল ডায়াগনস্টিক ল্যাব', 'Janasheba Hospital Diagnostic Lab')}
                  fallbackLabel="Pathology & Diagnostic Lab"
                  className="w-full h-auto object-cover aspect-[4/4.2]"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-5 sm:left-5 bg-white p-4 sm:p-5 rounded-2xl shadow-lg border border-slate-200/80">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 bg-secondary text-white rounded-xl flex items-center justify-center shrink-0">
                    <Activity size={22} />
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-slate-900 tabular-nums">
                      {t('১০০%', '100%')}
                    </div>
                    <div className="text-xs text-slate-600 font-semibold">
                      {t('নির্ভুল ও দ্রুত রিপোর্ট', 'Accurate & Fast Reports')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
