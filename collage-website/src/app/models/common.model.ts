export interface Testimonial {
  id: string;
  name: string;
  role: string;
  department: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Admission' | 'Academics' | 'Campus' | 'General';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  caption?: string;
}