export interface ContactFormPayload {
  name: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  website?: string; // honeypot
  startedAt?: number;
}

export interface FormSubmissionResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

export interface NewsletterPayload {
  email: string;
}
