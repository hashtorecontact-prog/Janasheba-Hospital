import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const testimonials = [
  {
    id: 1,
    content:
      'JH&DC-এর নিউরোসার্জারি টিম অসাধারণ সহায়তা এবং চিকিৎসা প্রদান করেছে। তাদের দক্ষতা এবং যত্নের জন্য আমি কৃতজ্ঞ।',
    contentEn:
      'The neurosurgery team at JH&DC provided exceptional support and care. I am deeply grateful for their expertise and dedication.',
    author: 'নাসরিন খান',
    authorEn: 'Nasrin Khan',
    role: 'নিউরোসার্জারি রোগী',
    roleEn: 'Neurosurgery Patient',
    rating: 5,
    source: 'Yelp',
  },
  {
    id: 2,
    content:
      'রোগীর সুস্থতার প্রতি তাদের পেশাদারিত্ব এবং নিষ্ঠার জন্য আমি JH&DC-কে অত্যন্ত সুপারিশ করছি।',
    contentEn:
      'I highly recommend JH&DC for their professionalism and sincere dedication to every patient’s recovery.',
    author: 'সুলতান মাহমুদ',
    authorEn: 'Sultan Mahmud',
    role: 'ইনডোর রোগী',
    roleEn: 'Indoor Patient',
    rating: 5,
    source: 'Google',
  },
  {
    id: 3,
    content:
      'আমার হাঁটুতে অনেক ব্যথা ছিল, কিন্তু জে এইচ অ্যান্ড ডিসি-এর অর্থোপেডিক বিভাগের চিকিৎসকেরা আমাকে সঠিক চিকিৎসা ও পরামর্শ দিয়ে সাহায্য করেছেন। এখন আমি স্বাভাবিকভাবে হাঁটতে পারছি।',
    contentEn:
      'I suffered from severe knee pain, and the orthopedic doctors at JH&DC guided me with the right treatment. Today I can walk comfortably again.',
    author: 'শাফিন মাহমুদ',
    authorEn: 'Shafin Mahmud',
    role: 'অর্থোপেডিক রোগী',
    roleEn: 'Orthopedic Patient',
    rating: 5,
    source: 'Facebook',
  },
];

interface TestimonialCardProps {
  testimonial: (typeof testimonials)[0];
  index: number;
  animateInView?: boolean;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  testimonial,
  index,
  animateInView = true,
}) => {
  const { lang } = useLanguage();
  const content = lang === 'en' ? testimonial.contentEn : testimonial.content;
  const author = lang === 'en' ? testimonial.authorEn : testimonial.author;
  const role = lang === 'en' ? testimonial.roleEn : testimonial.role;

  return (
    <motion.article
      initial={animateInView ? { opacity: 0, y: 18 } : undefined}
      whileInView={animateInView ? { opacity: 1, y: 0 } : undefined}
      viewport={animateInView ? { once: true, margin: '-40px' } : undefined}
      transition={animateInView ? { duration: 0.35, delay: index * 0.08 } : undefined}
      className="group relative h-full bg-white p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-slate-200/80 hover:border-primary/30 hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-3 sm:mb-5">
          <div className="flex items-center gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className="sm:w-[15px] sm:h-[15px] fill-amber-400 text-amber-400"
              />
            ))}
          </div>
          <Quote
            size={20}
            className="sm:w-6 sm:h-6 text-slate-200 group-hover:text-primary/25 transition-colors"
          />
        </div>

        <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
          "{content}"
        </p>
      </div>

      <div className="flex items-center gap-3 sm:gap-3.5 pt-3.5 mt-4 sm:pt-5 sm:mt-6 border-t border-slate-100">
        <div className="w-9 h-9 sm:w-10 sm:h-10 bg-primary/10 text-primary rounded-lg sm:rounded-xl flex items-center justify-center font-bold text-sm sm:text-base shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
          {author[0]}
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-slate-900 text-sm truncate">{author}</h3>
          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <span>{role}</span>
            <span aria-hidden="true">·</span>
            <span>{testimonial.source}</span>
          </p>
        </div>
      </div>
    </motion.article>
  );
};

export default function Testimonials() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const touchStartXRef = React.useRef<number | null>(null);
  const resumeTimerRef = React.useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (prefersReducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  React.useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const pauseTemporarily = (ms = 3500) => {
    setIsPaused(true);
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, ms);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current !== null) {
      const diff = touchStartXRef.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 36) {
        setActiveIndex((prev) =>
          diff > 0
            ? (prev + 1) % testimonials.length
            : (prev - 1 + testimonials.length) % testimonials.length
        );
      }
      touchStartXRef.current = null;
    }
    pauseTemporarily(3000);
  };

  return (
    <section className="py-12 md:py-16 bg-slate-50/80 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10 space-y-2">
          <p className="text-xs font-semibold text-secondary tracking-wide">
            {t('রোগীদের অভিজ্ঞতা', 'Patient Stories')}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
            {t('আমাদের রোগীদের মতামত', 'What Our Patients Say')}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            {t(
              'চিকিৎসা ও ডায়াগনস্টিক সেবা গ্রহণের পর আমাদের রোগীদের বাস্তব অভিজ্ঞতা।',
              'Real experiences shared by our patients after receiving treatment and diagnostic care.'
            )}
          </p>
        </div>

        {/* Desktop 3-Column Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Mobile Step-by-Step 2-Second Slider */}
        <div className="md:hidden space-y-4">
          <div
            className="overflow-hidden rounded-xl"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <motion.div
              className="flex items-stretch"
              animate={{ x: `-${activeIndex * 100}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full shrink-0">
                  <TestimonialCard
                    testimonial={testimonial}
                    index={index}
                    animateInView={false}
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Slide Indicators */}
          <div className="flex items-center justify-center gap-2" role="tablist" aria-label={t('রোগীদের মতামত স্লাইডার', 'Patient testimonials slider')}>
            {testimonials.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`${t('মতামত', 'Testimonial')} ${idx + 1}`}
                onClick={() => {
                  setActiveIndex(idx);
                  pauseTemporarily(3500);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? 'w-6 bg-primary' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
