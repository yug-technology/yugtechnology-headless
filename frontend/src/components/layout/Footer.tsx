import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import type { GlobalSettings } from '@/types/wordpress';

export function Footer({ globals }: { globals: GlobalSettings | null }) {
  const siteName = globals?.siteName || 'YugTechs';
  const logo = globals?.logoLight;
  const year = new Date().getFullYear();
  const columns = globals?.footerColumns ?? [];
  const socialLinks = globals?.socialLinks ?? [];
  const contact = globals?.contact;

  return (
    <footer className="border-t border-white/10 bg-[#0a0b0e] text-[#f5f5f7]">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-lg font-semibold" aria-label={`${siteName} home`}>
              {logo?.url ? (
                <Image
                  src={logo.url}
                  alt={logo.alt || siteName}
                  width={logo.width || 160}
                  height={logo.height || 40}
                  className="h-9 w-auto object-contain"
                />
              ) : (
                <>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4f7cff] font-mono text-sm font-bold text-white">
                    Y
                  </span>
                  <span className="font-display">{siteName}</span>
                </>
              )}
            </Link>
            {globals?.footerDescription && (
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9ba1ae]">
                {globals.footerDescription}
              </p>
            )}
            {(contact?.email || contact?.phone || contact?.address) && (
              <div className="mt-6 space-y-1.5 text-sm text-[#9ba1ae]">
                {contact.email && (
                  <p>
                    <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
                      {contact.email}
                    </a>
                  </p>
                )}
                {contact.phone && (
                  <p>
                    <a href={`tel:${contact.phone}`} className="transition-colors hover:text-white">
                      {contact.phone}
                    </a>
                  </p>
                )}
                {contact.address && <p>{contact.address}</p>}
              </div>
            )}
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {columns.length > 0 ? (
              columns.map((col, idx) => (
                <div key={`${col.heading}-${idx}`}>
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#9ba1ae]">
                    {col.heading}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {col.links?.map((entry, lIdx) => (
                      <li key={lIdx}>
                        <Link
                          href={entry.link?.url || '#'}
                          target={entry.link?.target || undefined}
                          className="text-[#d6d9e0] transition-colors hover:text-white"
                        >
                          {entry.link?.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <>
                <div>
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#9ba1ae]">
                    Navigation
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    <li><Link href="/about" className="text-[#d6d9e0] hover:text-white">About</Link></li>
                    <li><Link href="/services" className="text-[#d6d9e0] hover:text-white">Services</Link></li>
                    <li><Link href="/portfolio" className="text-[#d6d9e0] hover:text-white">Portfolio</Link></li>
                    <li><Link href="/blog" className="text-[#d6d9e0] hover:text-white">Blog</Link></li>
                    <li><Link href="/contact" className="text-[#d6d9e0] hover:text-white">Contact</Link></li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#9ba1ae] sm:flex-row sm:items-center">
          <p>{globals?.footerCopyright || `© ${year} ${siteName}. All rights reserved.`}</p>
          {socialLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-5">
              {socialLinks.map((soc, idx) => (
                <a
                  key={`${soc.platform}-${idx}`}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {soc.label || soc.platform}
                </a>
              ))}
            </div>
          )}
        </div>
      </Container>
    </footer>
  );
}
