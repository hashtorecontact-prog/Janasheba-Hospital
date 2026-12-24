import { Link } from 'react-router-dom';
import { Facebook, MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-50 pt-14 pb-8 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_0.8fr_1.3fr] gap-10 lg:gap-8 xl:gap-12">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-white border border-slate-200/80 shadow-xs shrink-0">
                <img
                  src="https://lh3.googleusercontent.com/d/1GpYSTYzLQYSzGE9Uf01iMYmkJPsTr5B7"
                  alt="Janasheba Hospital Logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h2 className="text-primary font-bold text-base leading-tight">
                  {t('জনসেবা হাসপাতাল', 'Janasheba Hospital')}
                </h2>
                <p className="text-secondary text-xs font-semibold">
                  {t('এন্ড ডায়াগনস্টিক সেন্টার', '& Diagnostic Center')}
                </p>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              {t(
                'আপনার সুস্থতা, আমাদের অঙ্গীকার। আধুনিক চিকিৎসা ও নির্ভুল ডায়াগনস্টিক সেবায় মোহাম্মদপুরের নির্ভরযোগ্য প্রতিষ্ঠান।',
                'Your wellness, our commitment. A trusted healthcare institution in Mohammadpur delivering modern treatment and accurate diagnostics.'
              )}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                id="footer-facebook-link"
                href="https://www.facebook.com/jhdc.social/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('জনসেবা হাসপাতাল ফেসবুক পেজ', 'Janasheba Hospital Facebook Page')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1877F2] text-white text-xs font-semibold shadow-sm shadow-[#1877F2]/25 hover:bg-[#166fe5] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200"
              >
                <Facebook size={16} className="fill-white text-white" />
                <span>Facebook Page</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-slate-900 font-bold text-sm tracking-wide mb-5">
              {t('বিভাগসমূহ', 'Departments')}
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <Link to="/doctors?category=Orthopedic" className="hover:text-primary transition-colors">
                  {t('অর্থোপেডিক সার্জারি (Orthopedics)', 'Orthopedic Surgery')}
                </Link>
              </li>
              <li>
                <Link to="/doctors?category=Neuro%20Surgery" className="hover:text-primary transition-colors">
                  {t('নিউরোসার্জারি (Neuro Surgery)', 'Neuro Surgery')}
                </Link>
              </li>
              <li>
                <Link to="/doctors?category=General%20Surgery" className="hover:text-primary transition-colors">
                  {t('জেনারেল সার্জারি (General Surgery)', 'General Surgery')}
                </Link>
              </li>
              <li>
                <Link to="/doctors?category=Gyne%20%26%20Obs" className="hover:text-primary transition-colors">
                  {t('স্ত্রীরোগ ও প্রসূতি (Gyne & Obs)', 'Gynecology & Obstetrics')}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-primary transition-colors">
                  {t('ল্যাব ও ডায়াগনস্টিক (Lab Tests)', 'Lab & Diagnostic Tests')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-slate-900 font-bold text-sm tracking-wide mb-5">
              {t('দ্রুত লিংক', 'Quick Links')}
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/doctors" className="hover:text-primary transition-colors">Doctors Directory</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Services & Lab</Link></li>
              <li><Link to="/gallery" className="hover:text-primary transition-colors">Hospital Gallery</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact & Location</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-slate-900 font-bold text-sm tracking-wide mb-5">
              {t('যোগাযোগ', 'Contact Us')}
            </h3>
            <ul className="space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0 mt-0.5" size={18} />
                <a
                  href="https://maps.app.goo.gl/g6Cq45X1i3WSHm6i8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors leading-relaxed"
                >
                  {t(
                    '১৬/১৯ সি, ব্লক-বি, বাবর রোড, মোহাম্মদপুর, ঢাকা-১২০৭, বাংলাদেশ',
                    '16/19 C, Block-B, Babar Road, Mohammadpur, Dhaka-1207, Bangladesh'
                  )}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-primary shrink-0 mt-0.5" size={18} />
                <div className="flex flex-col space-y-1 tabular-nums">
                  <a href="tel:01307225587" className="hover:text-primary transition-colors font-semibold">
                    01307-225587
                  </a>
                  <a href="tel:01612188861" className="hover:text-primary transition-colors font-semibold">
                    01612-188861
                  </a>
                  <a href="tel:01912074377" className="hover:text-primary transition-colors font-semibold">
                    01912-074377
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="text-primary shrink-0" size={18} />
                <a
                  href="mailto:janashebahospital.official@gmail.com"
                  className="hover:text-primary transition-colors whitespace-nowrap text-[11.5px] sm:text-xs xl:text-[13px]"
                >
                  janashebahospital.official@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-slate-500 text-xs">
          <p>
            {t(
              '© ২০২৬ জনসেবা হাসপাতাল এন্ড ডায়াগনস্টিক সেন্টার (JH&DC)',
              '© 2026 Janasheba Hospital & Diagnostic Center (JH&DC)'
            )}
          </p>
          <p>
            {t('বাবর রোড, মোহাম্মদপুর, ঢাকা-১২০৭ · Powered by Hashtore', 'Babar Road, Mohammadpur, Dhaka-1207 · Powered by Hashtore')}
          </p>
        </div>
      </div>
    </footer>
  );
}
