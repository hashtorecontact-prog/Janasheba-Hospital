import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingActions() {
  const { t } = useLanguage();

  return (
    <aside
      aria-label={t('দ্রুত যোগাযোগ ও জরুরি হটলাইন', 'Quick Contact & Emergency Hotline')}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 print:hidden"
    >
      {/* WhatsApp Floating Button */}
      <a
        id="floating-whatsapp-btn"
        href="https://wa.me/8801612188861"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('WhatsApp-এ মেসেজ পাঠান: +880 1612-188861', 'Message on WhatsApp: +880 1612-188861')}
        className="group flex items-center justify-end bg-[#15803d] hover:bg-[#166534] text-white p-3 sm:p-3.5 rounded-full shadow-lg shadow-emerald-900/20 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover:max-w-xs group-hover:opacity-100 transition-all duration-300 ease-out font-semibold text-sm text-white pr-0 group-hover:pr-2.5 hidden sm:inline-block">
          WhatsApp: 01612-188861
        </span>
        <MessageCircle size={22} className="shrink-0" />
      </a>

      {/* Call Floating Button */}
      <a
        id="floating-call-btn"
        href="tel:01307225587"
        aria-label={t('সরাসরি কল করুন: 01307-225587', 'Call directly: 01307-225587')}
        className="group flex items-center justify-end bg-primary hover:bg-primary-dark text-white p-3 sm:p-3.5 rounded-full shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover:max-w-xs group-hover:opacity-100 transition-all duration-300 ease-out font-semibold text-sm text-white pr-0 group-hover:pr-2.5 hidden sm:inline-block">
          {t('কল করুন: 01307-225587', 'Call Now: 01307-225587')}
        </span>
        <Phone size={22} className="shrink-0" />
      </a>
    </aside>
  );
}
