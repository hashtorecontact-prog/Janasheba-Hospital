export const services = [
  { title: 'C-ARM OT', image: 'https://lh3.googleusercontent.com/d/1Lp_OnXMjp5f6RtK_1a4JQK69mv_5748g' },
  { title: 'C-ARM X-RAY', image: 'https://lh3.googleusercontent.com/d/1X9ycPhky1yQpTNebpwjkscvYSJOsFmHN' },
  { title: 'ICU Including Ventilator', image: 'https://lh3.googleusercontent.com/d/1bQhZr2DF1J9mK_DqjijlTOaEmxo0_hJ3' },
  { title: 'Ophthalmic Surgical Microscope', image: 'https://lh3.googleusercontent.com/d/1Ow9zXpKWn-PKzHnvXTTBX5ER08pxdFtw' },
  { title: 'Anesthesia Machine', image: 'https://lh3.googleusercontent.com/d/11HqUVrBFVVmR9QndVNz7ydz194qjfMwI' },
];

export const labTests = [
  'CBC & ESR',
  'S. Electrolytes (ALTec)',
  'RBS',
  'S. Creatinine, Uric Acid',
  'Lipid Profile',
  'Liver Function Test (LFT)',
  'Blood Group (RH)',
  'HBsAg (ICT)',
  'HIV (ICT)',
  'T3, T4, TSH (Hormone)',
  'HbA1C',
  'ASO, CRP, RA, VDRL, Widal Test',
  'Urine Routine Test',
  'Mantoux Test (MT)',
];

export const stats = [
  { value: '30 বছর+', valueEn: '30+ Years', label: 'সেবা প্রদানকারী', labelEn: 'Years of Service', icon: 'Clock' },
  { value: '10,000+', valueEn: '10,000+', label: 'সন্তুষ্ট রোগী', labelEn: 'Satisfied Patients', icon: 'Users' },
  { value: '30+', valueEn: '30+', label: 'সার্টিফাইড ডাক্তার', labelEn: 'Certified Doctors', icon: 'Award' },
  { value: '400+', valueEn: '400+', label: 'কমপ্লিট কেস', labelEn: 'Completed Cases', icon: 'CheckCircle' },
];

export function getDoctorTitleEn(title: string, category: string): string {
  const map: Record<string, string> = {
    'হেড-নেক সার্জন': 'ENT & Head-Neck Surgeon',
    'কিডনি সার্জন ও ইউরোলজি বিশেষজ্ঞ': 'Kidney & Urology Specialist Surgeon',
    'Intensivist (আইসিইউ ও ক্রিটিক্যাল কেয়ার মেডিসিন বিশেষজ্ঞ)': 'ICU & Critical Care Intensivist',
    'ইন্টারনাল মেডিসিন বিশেষজ্ঞ': 'Internal Medicine Specialist',
    'জেনারেল এন্ড কলোরেক্টাল সার্জন': 'General & Colorectal Surgeon',
    'ক্যান্সার সার্জারি বিশেষজ্ঞ': 'Surgical Oncology Specialist',
    'হেপাটোবিলিয়ারি এন্ড সার্জিক্যাল গ্যাস্ট্রোএন্টারোলজি বিশেষজ্ঞ':
      'Hepatobiliary & Surgical Gastroenterology Specialist',
    'অর্থোপেডিক সার্জন': 'Orthopedic & Trauma Surgeon',
    'আর্থ্রোপ্লাস্টি ও স্পাইন সার্জন': 'Arthroplasty & Spine Surgeon',
    'স্ত্রী রোগ বিশেষজ্ঞ ও সার্জন': 'Gynecologist & Obstetric Surgeon',
    'নিউরোসার্জন': 'Neurosurgeon (Brain & Spine)',
  };
  return map[title] || `${category} Specialist`;
}
