import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { categories } from '../data';
import SafeImage from '../components/SafeImage';
import SeoHead from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';

export default function ContactUs() {
  const { lang, t } = useLanguage();
  const [name, setName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [department, setDepartment] = React.useState('Orthopedic');
  const [notes, setNotes] = React.useState('');
  const [error, setError] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const buildWhatsAppUrl = () =>
    `https://wa.me/8801612188861?text=${encodeURIComponent(
      `অ্যাপয়েন্টমেন্ট অনুরোধ:\nনাম: ${name.trim()}\nমোবাইল: ${phone.trim()}\nবিভাগ: ${department}${notes.trim() ? `\nসমস্যা/নোট: ${notes.trim()}` : ''}`
    )}`;

  const whatsappInquiryUrl = buildWhatsAppUrl();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (name.trim().length < 2) {
      setError(t('দয়া করে রোগীর পূর্ণ নাম লিখুন।', 'Please enter the patient’s full name.'));
      return;
    }
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
      setError(
        t(
          'দয়া করে সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন (যেমন: 01307225587)।',
          'Please enter a valid 11-digit mobile number (e.g. 01307225587).'
        )
      );
      return;
    }
    setError('');
    setSubmitted(true);

    const whatsappUrl = buildWhatsAppUrl();
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pb-20">
      <SeoHead
        title="Contact & Appointment | Janasheba Hospital, Mohammadpur, Dhaka"
        description={t(
          'জনসেবা হাসপাতাল এন্ড ডায়াগনস্টিক সেন্টার, ১৬/১৯ সি, ব্লক-বি, বাবর রোড, মোহাম্মদপুর, ঢাকা-১২০৭। হটলাইন: 01307-225587, 01612-188861।',
          'Contact Janasheba Hospital & Diagnostic Center, 16/19 C, Block-B, Babar Road, Mohammadpur, Dhaka-1207. Hotline: 01307-225587, 01612-188861.'
        )}
      />

      {/* Header */}
      <section className="bg-slate-50/80 py-12 sm:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center space-y-5 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white shadow-md bg-white"
          >
            <SafeImage
              src="https://lh3.googleusercontent.com/d/122_qV81IJ3J1T3G6sP4QqPnYTzTAIcnT"
              alt={t('জনসেবা হাসপাতাল', 'Janasheba Hospital')}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900">
              {t('আমাদের সাথে', 'Contact')} <span className="text-primary">{t('যোগাযোগ করুন', 'Us')}</span>
            </h1>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              {t(
                'আপনার যেকোনো জিজ্ঞাসা, ডাক্তারের সিরিয়াল বা জরুরি প্রয়োজনে ২৪ ঘণ্টা আমাদের সাথে যোগাযোগ করুন।',
                'Reach out 24/7 for specialist appointments, diagnostic inquiries, or emergency assistance.'
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Contact Cards + Inquiry Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Address Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="w-11 h-11 bg-primary/8 text-primary rounded-xl flex items-center justify-center">
                  <MapPin size={22} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 mb-1">
                    {t('ঠিকানা', 'Address')}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(
                      '১৬/১৯ সি, ব্লক-বি, বাবর রোড, মোহাম্মদপুর, ঢাকা-১২০৭, বাংলাদেশ',
                      '16/19 C, Block-B, Babar Road, Mohammadpur, Dhaka-1207, Bangladesh'
                    )}
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="w-11 h-11 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center">
                  <Phone size={22} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 mb-1">
                    {t('ফোন / হটলাইন (২৪/৭)', 'Phone / Hotline (24/7)')}
                  </h2>
                  <div className="space-y-1 tabular-nums">
                    <a
                      href="tel:01307225587"
                      className="block text-slate-800 hover:text-primary text-base font-bold transition-colors"
                    >
                      01307-225587
                    </a>
                    <a
                      href="tel:01612188861"
                      className="block text-slate-800 hover:text-primary text-base font-bold transition-colors"
                    >
                      01612-188861
                    </a>
                    <a
                      href="tel:01912074377"
                      className="block text-slate-800 hover:text-primary text-base font-bold transition-colors"
                    >
                      01912-074377
                    </a>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="w-11 h-11 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center">
                  <Mail size={22} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 mb-1">
                    {t('ইমেইল', 'Email')}
                  </h2>
                  <a
                    href="mailto:janashebahospital.official@gmail.com"
                    className="text-sm text-slate-700 hover:text-primary font-medium break-all transition-colors"
                  >
                    janashebahospital.official@gmail.com
                  </a>
                </div>
              </div>

              {/* Schedule Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="w-11 h-11 bg-amber-50 text-amber-700 rounded-xl flex items-center justify-center">
                  <Clock size={22} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 mb-1">
                    {t('সময়সূচী', 'Opening Hours')}
                  </h2>
                  <p className="text-sm text-slate-600">
                    {t('জরুরি বিভাগ: ২৪ ঘণ্টা খোলা', 'Emergency: Open 24 Hours')}
                  </p>
                  <p className="text-sm text-slate-600">
                    {t('আউটডোর: সকাল ১০টা - রাত ৮টা', 'Outdoor: 10:00 AM - 8:00 PM')}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Appointment Form */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {t('দ্রুত অ্যাপয়েন্টমেন্ট অনুরোধ', 'Quick Appointment Request')}
                </h2>
                <p className="text-sm text-slate-600">
                  {t(
                    'আপনার তথ্য দিন এবং সরাসরি WhatsApp-এ অ্যাপয়েন্টমেন্ট কনফার্ম করুন।',
                    'Enter your details to send an appointment request directly on WhatsApp.'
                  )}
                </p>
              </div>

              {submitted ? (
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-secondary shrink-0 mt-0.5" size={22} />
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-900">
                        {t('তথ্য প্রস্তুত হয়েছে!', 'Request Ready!')}
                      </h3>
                      <p className="text-sm text-slate-700">
                        {t('রোগী:', 'Patient:')} <span className="font-semibold">{name}</span> ·{' '}
                        {t('মোবাইল:', 'Phone:')}{' '}
                        <span className="font-semibold tabular-nums">{phone}</span> ·{' '}
                        {t('বিভাগ:', 'Dept:')} <span className="font-semibold">{department}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-emerald px-5 py-3 text-sm"
                    >
                      <MessageCircle size={17} />
                      <span>{t('WhatsApp-এ পাঠান', 'Open WhatsApp')}</span>
                    </a>
                    <a href="tel:01307225587" className="btn-primary px-5 py-3 text-sm tabular-nums">
                      <Phone size={16} />
                      <span>{t('সরাসরি কল: 01307-225587', 'Call: 01307-225587')}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setNotes('');
                      }}
                      className="btn-secondary px-4 py-3 text-sm"
                    >
                      {t('নতুন অনুরোধ', 'New Request')}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="patient-name" className="block text-xs font-semibold text-slate-700">
                        {t('রোগীর নাম *', 'Patient Name *')}
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('আপনার পূর্ণ নাম', 'Enter full name')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="patient-phone" className="block text-xs font-semibold text-slate-700">
                        {t('মোবাইল নম্বর *', 'Mobile Number *')}
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="01XXXXXXXXX"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="patient-dept" className="block text-xs font-semibold text-slate-700">
                      {t('বিভাগ নির্বাচন করুন', 'Select Department')}
                    </label>
                    <select
                      id="patient-dept"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    >
                      {categories
                        .filter((c) => c.id !== 'all')
                        .map((cat) => (
                          <option key={cat.id} value={cat.nameEn}>
                            {lang === 'en' ? cat.nameEn : `${cat.name} (${cat.nameEn})`}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="patient-notes" className="block text-xs font-semibold text-slate-700">
                      {t('সমস্যার সংক্ষিপ্ত বিবরণ (ঐচ্ছিক)', 'Brief Note / Preferred Doctor (Optional)')}
                    </label>
                    <textarea
                      id="patient-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t('ডাক্তারের নাম বা পছন্দের সময় লিখতে পারেন...', 'Doctor name or preferred visiting time...')}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-semibold text-red-600">
                      {error}
                    </p>
                  )}

                  <button type="submit" className="btn-emerald px-6 py-3.5 text-sm sm:text-base">
                    <Send size={16} />
                    <span>{t('WhatsApp-এ অ্যাপয়েন্টমেন্ট পাঠান', 'Send Appointment via WhatsApp')}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Google Map Preview */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white p-3 rounded-3xl border border-slate-200/80 shadow-md overflow-hidden relative">
              <div className="aspect-[4/4.5] w-full rounded-2xl overflow-hidden bg-slate-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.889669569651!2d90.36067717602334!3d23.75131348873919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755bf509939599d%3A0x109159939599d!2sJanasheba%20Hospital%20%26%20Diagnostic%20Center!5e0!3m2!1sen!2sbd!4v1710148428345!5m2!1sen!2sbd"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Janasheba Hospital Location Map"
                />
              </div>

              <div className="mt-3">
                <a
                  href="https://maps.app.goo.gl/g6Cq45X1i3WSHm6i8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full py-3.5 px-5 text-sm sm:text-base"
                >
                  <MapPin size={18} />
                  <span>{t('Google Maps-এ লোকেশন দেখুন', 'Open Location in Google Maps')}</span>
                </a>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-6 rounded-2xl space-y-2">
              <h3 className="font-bold text-base">
                {t('লোকেশন নির্দেশনা', 'Directions')}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {t(
                  '১৬/১৯ সি, ব্লক-বি, বাবর রোড, মোহাম্মদপুর, ঢাকা-১২০৭। কলেজ গেট ও শ্যামলী স্কয়ারের সন্নিকটে বাবর রোডের প্রধান সড়কের পাশেই অবস্থিত।',
                  '16/19 C, Block-B, Babar Road, Mohammadpur, Dhaka-1207 — conveniently located on Babar Road near College Gate and Shyamoli Square.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
