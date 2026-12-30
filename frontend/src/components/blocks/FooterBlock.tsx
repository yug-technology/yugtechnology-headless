import { Footer } from '@/components/layout/Footer';
import type { FooterBlockData } from '@/types/blocks';

export function FooterBlock({ data }: { data: FooterBlockData }) {
  return (
    <Footer
      globals={{
        siteName: 'YugTechs',
        tagline: '',
        logoLight: null,
        logoDark: null,
        announcement: { enabled: false, message: '', link: null },
        headerCta: null,
        primaryMenu: [],
        footerMenu: [],
        legalMenu: [],
        contact: { email: '', phone: '', address: '' },
        socialLinks: data.social_links ?? [],
        footerDescription: data.description ?? '',
        footerCopyright: data.copyright ?? '',
        footerColumns: data.columns ?? [],
      }}
    />
  );
}
