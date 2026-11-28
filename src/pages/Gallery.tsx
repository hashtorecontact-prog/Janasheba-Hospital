import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import SafeImage from '../components/SafeImage';
import SeoHead from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';

const galleryImages = [
  { url: 'https://lh3.googleusercontent.com/d/1JtIzUEw-_9B1P9xDouwTSMjr0SvJYaNy', titleBn: 'হাসপাতাল প্রবেশদ্বার', titleEn: 'Hospital Entry' },
  { url: 'https://lh3.googleusercontent.com/d/1AkCYpkGnmVsKttGxoblDc-wicjxLHDGe', titleBn: 'রিসেপশন ডেস্ক', titleEn: 'Reception Desk' },
  { url: 'https://lh3.googleusercontent.com/d/14bIP5VgizclriqxsUlOtmq6SbZWprg-o', titleBn: 'রিসেপশন লাউঞ্জ', titleEn: 'Reception Lounge' },
  { url: 'https://lh3.googleusercontent.com/d/1bFQ8Yp2khv0EsdJDM33UkpwsC7SRUgZF', titleBn: 'তথ্য ও অনুসন্ধান কেন্দ্র', titleEn: 'Help & Inquiry Desk' },
  { url: 'https://lh3.googleusercontent.com/d/1DhCR2b7cXYv8n_Mu7iumZUFd0YDdfhtl', titleBn: 'রোগী ও স্বজনদের ওয়েটিং জোন', titleEn: 'Waiting Zone' },
  { url: 'https://lh3.googleusercontent.com/d/1R0fCfJkqYo9sHOIrTX4y9jEFu-XUH-GC', titleBn: 'ওয়েটিং লাউঞ্জ', titleEn: 'Waiting Lounge' },
  { url: 'https://lh3.googleusercontent.com/d/1SDlOquEQA8ECnAIvGFmVvYmvZ1MKmQCR', titleBn: 'ডাক্তার কনসালটেশন রুম', titleEn: 'Consultation Room' },
  { url: 'https://lh3.googleusercontent.com/d/1xgHhIWgpRiKR6IUe4i8kXJvCliGlzUXy', titleBn: 'বিশেষজ্ঞ চেম্বার', titleEn: 'Doctor Chamber' },
  { url: 'https://lh3.googleusercontent.com/d/1xf5XURykYFbbQNHFJRVeEsugaANMGxfW', titleBn: 'মডেল ফার্মেসি', titleEn: 'Model Pharmacy' },
  { url: 'https://lh3.googleusercontent.com/d/1X4H37R49ivnQfC05Xo9ZOEeSTqu9wHrp', titleBn: 'আধুনিক ল্যাব সুবিধা', titleEn: 'Modern Lab Facility' },
  { url: 'https://lh3.googleusercontent.com/d/1RlKZkprsCVhgT2kNYBkCEo_X7sEqEfMB', titleBn: 'প্যাথলজি ইউনিট', titleEn: 'Pathology Unit' },
  { url: 'https://lh3.googleusercontent.com/d/1hO3DBRzMkyjbwNQT1dq3M2A1qNVH5tbt', titleBn: 'আইসিইউ ইউনিট', titleEn: 'ICU Unit' },
  { url: 'https://lh3.googleusercontent.com/d/1RhK6OXrI96VbOjHgcOxD5Zh2mnMH_2Ay', titleBn: 'নিবিড় পরিচর্যা কেন্দ্র', titleEn: 'Intensive Care Unit' },
  { url: 'https://lh3.googleusercontent.com/d/1EgT_fPXB0SaOzHTFCSFkOcbBaY6dk3Nv', titleBn: 'আইসিইউ মনিটরিং', titleEn: 'ICU Monitoring' },
  { url: 'https://lh3.googleusercontent.com/d/1bQhZr2DF1J9mK_DqjijlTOaEmxo0_hJ3', titleBn: 'ভেন্টিলেটর সাপোর্ট', titleEn: 'ICU Ventilator Support' },
  { url: 'https://lh3.googleusercontent.com/d/1Lp_OnXMjp5f6RtK_1a4JQK69mv_5748g', titleBn: 'মডুলার অপারেশন থিয়েটার', titleEn: 'C-ARM Operation Theater' },
  { url: 'https://lh3.googleusercontent.com/d/1X9ycPhky1yQpTNebpwjkscvYSJOsFmHN', titleBn: 'ডিজিটাল ইমেজিং ও এক্স-রে', titleEn: 'C-ARM Digital X-Ray' },
  { url: 'https://lh3.googleusercontent.com/d/1gkF_SE1JrMH8fmLTS9HL1_Pld1sX66u6', titleBn: 'ডায়াগনস্টিক সেন্টার', titleEn: 'Diagnostic Center' },
  { url: 'https://lh3.googleusercontent.com/d/1wUEIezJeZgIPGwqnb0aDBjg8SQcO4XEF', titleBn: 'ইনডোর রোগী ওয়ার্ড', titleEn: 'Patient Ward' },
  { url: 'https://lh3.googleusercontent.com/d/11pViD4xQ2H_8JJ8GhWJRWzJP2-FcXgEX', titleBn: 'পরিচ্ছন্ন কেবিন সুবিধা', titleEn: 'Hospital Cabin' },
  { url: 'https://lh3.googleusercontent.com/d/1IshoknPMG8rPDeTqAf_EmQfhkW9Iewcq', titleBn: 'জরুরি সেবা ইউনিট', titleEn: 'Emergency Care Unit' },
  { url: 'https://lh3.googleusercontent.com/d/1e3ZJ3-xk49MX0PSYPClNSjgVFYiP4-lc', titleBn: 'নার্সিং স্টেশন', titleEn: 'Nursing Station' },
  { url: 'https://lh3.googleusercontent.com/d/1nu2grJ_8ZzamSVxIplmQEoyW5pUP_qa-', titleBn: 'সার্জিক্যাল যন্ত্রপাতি', titleEn: 'Surgical Equipment' },
  { url: 'https://lh3.googleusercontent.com/d/1KqbnXV_cMNeXdpeoL0jT8xT1_oQO-lH8', titleBn: 'পোস্ট-অপারেটিভ রিকভারি', titleEn: 'Post-Operative Recovery' },
  { url: 'https://lh3.googleusercontent.com/d/1iMjwnKgF8w3BC6e7Ap4l86ynLiIHhtId', titleBn: 'হাসপাতাল করিডোর', titleEn: 'Hospital Corridor' },
  { url: 'https://lh3.googleusercontent.com/d/1p5MXl4OqF2ZnE5TiZu4HlJ3Wzdr3lEgu', titleBn: 'ডায়াগনস্টিক রিপোর্ট ডেস্ক', titleEn: 'Report Delivery Desk' },
  { url: 'https://lh3.googleusercontent.com/d/1_iBdogFocVQ7gN773mdPkt7nhwKIZ8_g', titleBn: 'হাসপাতাল প্রাঙ্গণ', titleEn: 'Hospital Premises' },
];

export default function Gallery() {
  const { lang, t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % galleryImages.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  return (
    <div className="pb-20">
      <SeoHead
        title="Hospital Gallery | Janasheba Hospital & Diagnostic Center"
        description={t(
          'জনসেবা হাসপাতাল ও ডায়াগনস্টিক সেন্টারের আইসিইউ, অপারেশন থিয়েটার, ডায়াগনস্টিক ল্যাব এবং পরিচ্ছন্ন পরিবেশের স্থিরচিত্র।',
          'Photo gallery of Janasheba Hospital & Diagnostic Center including ICU, operation theaters, pathology lab, and patient facilities.'
        )}
      />

      {/* Header */}
      <section className="bg-slate-50/80 py-14 sm:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900"
          >
            {t('আমাদের', 'Hospital')} <span className="text-secondary">{t('গ্যালারি', 'Gallery')}</span>
          </motion.h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            {t(
              'আমাদের হাসপাতালের পরিবেশ, আইসিইউ, অপারেশন থিয়েটার এবং আধুনিক সুযোগ-সুবিধার স্থিরচিত্র। বড় করে দেখতে যেকোনো ছবিতে ক্লিক করুন।',
              'Photos of our clinical environment, ICU, operation theaters, and modern facilities. Click any photo to view full size.'
            )}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img, index) => {
            const title = lang === 'en' ? img.titleEn : `${img.titleBn} (${img.titleEn})`;
            return (
              <motion.button
                type="button"
                key={img.url}
                onClick={() => setSelectedIndex(index)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: Math.min((index % 6) * 0.05, 0.25) }}
                className="group relative h-64 sm:h-72 w-full text-left rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-200 bg-slate-100"
              >
                <SafeImage
                  src={img.url}
                  alt={title}
                  fallbackLabel={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-5">
                  <h2 className="text-white font-bold text-sm sm:text-base">{title}</h2>
                  <span className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-xs text-white flex items-center justify-center shrink-0">
                    <Maximize2 size={15} />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={
              lang === 'en'
                ? galleryImages[selectedIndex].titleEn
                : galleryImages[selectedIndex].titleBn
            }
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 text-white">
                <span className="font-semibold text-sm sm:text-base truncate pr-4">
                  {lang === 'en'
                    ? galleryImages[selectedIndex].titleEn
                    : `${galleryImages[selectedIndex].titleBn} (${galleryImages[selectedIndex].titleEn})`}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={t('বন্ধ করুন', 'Close')}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
                <img
                  src={galleryImages[selectedIndex].url}
                  alt={
                    lang === 'en'
                      ? galleryImages[selectedIndex].titleEn
                      : galleryImages[selectedIndex].titleBn
                  }
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + galleryImages.length) % galleryImages.length
                    )
                  }
                  aria-label={t('পূর্ববর্তী ছবি', 'Previous photo')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % galleryImages.length)}
                  aria-label={t('পরবর্তী ছবি', 'Next photo')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
