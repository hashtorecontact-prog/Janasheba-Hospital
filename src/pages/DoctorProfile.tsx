import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Phone,
  Calendar,
  MapPin,
  Share2,
  Award,
  GraduationCap,
  Check,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { doctors } from '../data';
import { getDoctorTitleEn } from '../constants';
import React from 'react';
import SafeImage from '../components/SafeImage';
import SeoHead from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';

export default function DoctorProfile() {
  const { lang, t } = useLanguage();
  const { id } = useParams();
  const navigate = useNavigate();
  const [showCopied, setShowCopied] = React.useState(false);
  const doctor = doctors.find((d) => d.id === id);

  const handleShare = async () => {
    if (!doctor) return;
    const shareData = {
      title: `${lang === 'en' ? doctor.nameEn : doctor.name} - ${lang === 'en' ? doctor.category : doctor.categoryBn}`,
      text: t(
        `${doctor.name} এর প্রোফাইল ও সময়সূচী দেখুন জনসেবা হাসপাতালে।`,
        `View ${doctor.nameEn}'s profile and schedule at Janasheba Hospital.`
      ),
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShowCopied(true);
        setTimeout(() => setShowCopied(false), 2200);
      }
    } catch {
      // User cancelled native share sheet
    }
  };

  if (!doctor) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center px-4">
        <SeoHead
          title={t('ডাক্তার পাওয়া যায়নি | জনসেবা হাসপাতাল', 'Doctor Not Found | Janasheba Hospital')}
          description={t('অনুরোধকৃত ডাক্তারের প্রোফাইল খুঁজে পাওয়া যায়নি।', 'The requested doctor profile could not be found.')}
          noIndex
        />
        <div className="text-center space-y-5 bg-white p-8 rounded-2xl border border-slate-200 max-w-md w-full">
          <h1 className="text-2xl font-bold text-slate-900">
            {t('ডাক্তার পাওয়া যায়নি', 'Doctor Not Found')}
          </h1>
          <p className="text-sm text-slate-600">
            {t(
              'দয়া করে আমাদের ডাক্তারদের তালিকা থেকে আপনার প্রয়োজনীয় বিশেষজ্ঞ বেছে নিন।',
              'Please choose a specialist from our doctors directory.'
            )}
          </p>
          <Link to="/doctors" className="btn-primary px-6 py-3 text-sm">
            {t('ডাক্তারদের তালিকায় ফিরে যান', 'Back to Doctors Directory')}
          </Link>
        </div>
      </div>
    );
  }

  const drName = lang === 'en' ? doctor.nameEn : doctor.name;
  const drTitle = lang === 'en' ? getDoctorTitleEn(doctor.title, doctor.category) : doctor.title;

  const whatsappText = encodeURIComponent(
    `আসসালামু আলাইকুম, আমি জনসেবা হাসপাতালে ${doctor.name} (${doctor.nameEn})-এর সাথে অ্যাপয়েন্টমেন্ট নিতে চাই।`
  );

  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doctor.nameEn,
    alternateName: doctor.name,
    url: `https://janasheba.com/doctor/${doctor.id}`,
    medicalSpecialty: doctor.category,
    description: `${doctor.title}. ${doctor.qualifications}`,
    image: doctor.image,
    worksFor: {
      '@type': 'Hospital',
      name: 'Janasheba Hospital & Diagnostic Center',
      url: 'https://janasheba.com/',
      telephone: '+8801307225587',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '16/19 C, Block-B, Babar Road, Mohammadpur',
        addressLocality: 'Dhaka',
        postalCode: '1207',
        addressCountry: 'BD',
      },
    },
  };

  return (
    <div className="min-h-screen bg-slate-50/70 pb-20 relative">
      <SeoHead
        title={`${doctor.nameEn} (${doctor.category}) | ${t('জনসেবা হাসপাতাল', 'Janasheba Hospital')}`}
        description={`${doctor.name} (${doctor.nameEn}) - ${doctor.categoryBn}। ${doctor.title}। চেম্বার: জনসেবা হাসপাতাল, বাবর রোড, মোহাম্মদপুর, ঢাকা। অ্যাপয়েন্টমেন্ট: 01307-225587`}
        image={doctor.image}
        type="profile"
        schema={physicianSchema}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {showCopied && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-5 py-3 rounded-xl flex items-center gap-2.5 shadow-xl"
          >
            <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
              <Check size={12} />
            </div>
            <span className="text-sm font-semibold whitespace-nowrap">
              {t('প্রোফাইল লিংক কপি করা হয়েছে', 'Profile link copied!')}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-3 py-2 -ml-3 rounded-xl text-slate-600 hover:text-primary hover:bg-white transition-all font-semibold text-sm active:scale-95"
        >
          <ArrowLeft size={18} />
          <span>{t('ফিরে যান', 'Go Back')}</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Profile Card & Quick Info */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200/80"
            >
              <div className="aspect-[4/4.5] overflow-hidden bg-slate-100">
                <SafeImage
                  src={doctor.image}
                  alt={`${drName} - ${lang === 'en' ? doctor.category : doctor.categoryBn}`}
                  fallbackLabel={drName}
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 space-y-5">
                <div className="text-center space-y-1">
                  <p className="text-primary font-semibold text-xs sm:text-sm">
                    {lang === 'en' ? `${doctor.category} Specialist` : `${doctor.categoryBn} · ${doctor.category}`}
                  </p>
                  <h1 className="text-2xl font-extrabold text-slate-900 leading-snug">
                    {drName}
                  </h1>
                  <p className="text-xs text-slate-500 font-medium">
                    {lang === 'en' ? doctor.name : doctor.nameEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <a
                    id="doctor-profile-appointment-call"
                    href="tel:01307225587"
                    className="btn-primary w-full py-3.5 px-5 text-sm sm:text-base"
                  >
                    <Phone size={18} />
                    <span>{t('কল করে সিরিয়াল দিন', 'Call for Appointment')}</span>
                  </a>
                  <a
                    href={`https://wa.me/8801612188861?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-emerald w-full py-3.5 px-5 text-sm sm:text-base"
                  >
                    <MessageCircle size={18} />
                    <span>{t('WhatsApp-এ অ্যাপয়েন্টমেন্ট', 'Book via WhatsApp')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="btn-secondary w-full py-3 px-5 text-sm"
                  >
                    <Share2 size={17} />
                    <span>{t('প্রোফাইল শেয়ার করুন', 'Share Profile')}</span>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Quick Chamber Info */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-5">
              <h2 className="font-bold text-slate-900 text-base">
                {t('চেম্বারের তথ্য', 'Chamber Information')}
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center shrink-0">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold mb-0.5">
                      {t('ঠিকানা', 'Address')}
                    </p>
                    <a
                      href="https://maps.app.goo.gl/g6Cq45X1i3WSHm6i8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-slate-700 leading-relaxed hover:text-primary transition-colors"
                    >
                      {t(
                        '১৬/১৯ সি, ব্লক-বি, বাবর রোড, মোহাম্মদপুর, ঢাকা-১২০৭',
                        '16/19 C, Block-B, Babar Road, Mohammadpur, Dhaka-1207'
                      )}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center shrink-0">
                    <Calendar size={19} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold mb-0.5">
                      {t('সময়সূচী', 'Schedule')}
                    </p>
                    <p className="text-sm text-slate-700">
                      {t('জরুরি বিভাগ: ২৪ ঘণ্টা', 'Emergency: 24 Hours')}
                    </p>
                    <p className="text-sm text-slate-700 whitespace-pre-line mt-0.5 leading-relaxed">
                      {doctor.visitingTime
                        ? doctor.visitingTime.startsWith('আউটডোর')
                          ? doctor.visitingTime
                          : `${t('আউটডোর:', 'Outdoor:')} ${doctor.visitingTime}`
                        : t('আউটডোর: সকাল ১০টা - রাত ৮টা', 'Outdoor: 10:00 AM - 8:00 PM')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="bg-white p-6 sm:p-8 lg:p-10 rounded-3xl border border-slate-200/80 shadow-xs space-y-8 sm:space-y-10"
            >
              {/* About */}
              <section className="space-y-4">
                <div className="flex items-center gap-2.5 text-primary">
                  <Award size={22} />
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {t('বিশেষজ্ঞ পরিচিতি', 'Specialist Overview')}
                  </h2>
                </div>
                <div className="p-5 sm:p-6 bg-slate-50 rounded-2xl border border-slate-200/70">
                  {doctor.subtitle ? (
                    <div className="space-y-2">
                      <p className="text-slate-900 text-lg sm:text-xl font-bold leading-relaxed">
                        {drTitle}
                      </p>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {doctor.subtitle}
                      </p>
                    </div>
                  ) : (
                    <p className="text-slate-800 text-base sm:text-lg font-semibold leading-relaxed">
                      {drTitle}
                    </p>
                  )}
                </div>
              </section>

              {/* Qualifications */}
              <section className="space-y-4">
                <div className="flex items-center gap-2.5 text-primary">
                  <GraduationCap size={22} />
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {t('শিক্ষাগত যোগ্যতা ও অভিজ্ঞতা', 'Qualifications & Experience')}
                  </h2>
                </div>
                <p className="text-slate-700 leading-relaxed sm:leading-loose text-base sm:text-lg whitespace-pre-line">
                  {doctor.qualifications}
                </p>
              </section>

              {/* Services Offered */}
              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {t('প্রদানকৃত সেবাসমূহ', 'Services Offered')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    t('উন্নত চিকিৎসা পরামর্শ', 'Specialist Consultation'),
                    t('জটিল সার্জারি ও অপারেশন', 'Advanced Surgery & Procedures'),
                    t('নিয়মিত ফলোআপ চেক-আপ', 'Regular Follow-Up Care'),
                    t('২৪/৭ জরুরি স্বাস্থ্যসেবা', '24/7 Emergency Support'),
                  ].map((service) => (
                    <div
                      key={service}
                      className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/60"
                    >
                      <CheckCircle2 size={18} className="text-secondary shrink-0" />
                      <span className="font-semibold text-slate-800 text-sm sm:text-base">
                        {service}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>

            {/* Appointment CTA */}
            <div className="bg-primary p-6 sm:p-10 rounded-3xl text-white overflow-hidden relative">
              <div className="relative z-10 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold">
                  {t('অ্যাপয়েন্টমেন্ট নিতে চান?', 'Need an Appointment?')}
                </h2>
                <p className="text-blue-100 max-w-lg text-sm sm:text-base">
                  {t(
                    'সিরিয়াল বা পরামর্শের জন্য সরাসরি আমাদের হটলাইন নম্বরে কল করুন অথবা WhatsApp-এ মেসেজ দিন।',
                    'Call our hotline directly or send a WhatsApp message to confirm your consultation slot.'
                  )}
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                  <a
                    id="doctor-profile-cta-call"
                    href="tel:01307225587"
                    className="inline-flex items-center justify-center gap-2.5 bg-white text-primary px-6 py-3.5 rounded-xl font-bold hover:bg-slate-50 hover:-translate-y-0.5 active:scale-[0.97] transition-all shadow-md text-sm sm:text-base tabular-nums"
                  >
                    <Phone size={18} />
                    <span>{t('কল করুন: 01307-225587', 'Call: 01307-225587')}</span>
                  </a>
                  <a
                    href={`https://wa.me/8801612188861?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-emerald-600 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-emerald-700 hover:-translate-y-0.5 active:scale-[0.97] transition-all shadow-md text-sm sm:text-base"
                  >
                    <MessageCircle size={18} />
                    <span>{t('WhatsApp মেসেজ', 'WhatsApp Message')}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
