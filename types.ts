export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  time?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
