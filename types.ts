
export interface NavItem {
  label: string;
  path: string;
  subItems?: NavItem[];
}

export interface CarouselSlide {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  buttonText: string;
}

export interface TechnologyProduct {
  id: string;
  name: string;
  category: string;
  price: string;
  accessibilityFeature: string;
}
