export interface Doctor {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  categories?: string[];
  categoryBn: string;
  title: string;
  subtitle?: string;
  qualifications: string;
  image: string;
  visitingTime?: string;
}

export interface NavItem {
  label: string;
  path: string;
}
