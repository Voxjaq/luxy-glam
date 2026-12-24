import type { PortfolioCategory } from '@/constants/categories';

export interface PortfolioItem {
  id: string;
  title: string;
  description: string | null;
  category: PortfolioCategory;
  image_path: string;
  featured: boolean;
  published: boolean;
  display_order: number;
}

export interface Testimonial {
  id: string;
  client_name: string;
  review: string;
  service: string | null;
  permission_granted: boolean;
  published: boolean;
}

export const ENQUIRY_STATUSES = ['new', 'contacted', 'booked', 'closed', 'spam'] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export interface Enquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  service_interest: string | null;
  event_date: string | null;
  message: string;
  status: EnquiryStatus;
  created_at: string;
}
