export interface ServiceItem {
  id: string;
  code?: string;
  title: string;
  subtitle?: string;
  description: string;
  points: string[];
  icon: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  services: ServiceItem[];
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
  icon: string;
  stat?: string;
}
