'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { setMobileMenuOpen, setScrolled, toggleMobileMenu } from '@/store/slices/uiSlice';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import type { GlobalSettings, MenuItem } from '@/types/wordpress';

const DEFAULT_NAV_ROUTES: MenuItem[] = [
  { id: 1, label: 'About', url: '/about', parentId: 0, children: [] },
  { id: 2, label: 'Services', url: '/services', parentId: 0, children: [] },
  { id: 3, label: 'Portfolio', url: '/portfolio', parentId: 0, children: [] },
  { id: 4, label: 'Blog', url: '/blog', parentId: 0, children: [] },
  { id: 5, label: 'Contact', url: '/contact', parentId: 0, children: [] },
];

export function Header({ globals }: { globals: GlobalSettings | null }) {
  const dispatch = useAppDispatch();
  const mobileMenuOpen = useAppSelector((s) => s.ui.mobileMenuOpen);
  const scrolled = useAppSelector((s) => s.ui.scrolled);

  const navItems = globals?.primaryMenu?.length ? globals.primaryMenu : DEFAULT_NAV_ROUTES;
  const siteName = globals?.siteName || 'YugTechs';
  const logo = globals?.logoLight;
  const cta = globals?.headerCta ?? { title: 'Start a Project', url: '/contact' };

  useEffect(() => {
    const onScroll = () => dispatch(setScrolled(window.scrollY > 24));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dispatch]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-white/10 bg-[#0a0b0e]/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-[#0a0b0e]/60 backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#f5f5f7]"
          aria-label={`${siteName} home`}
        >
          {logo?.url ? (
            <Image
              src={logo.url}
              alt={logo.alt || siteName}
              width={logo.width || 160}
              height={logo.height || 40}
              priority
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

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.url}
              className="text-sm font-medium text-[#b5bac6] transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button href={cta.url} target={cta.target} size="sm">
            {cta.title}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => dispatch(toggleMobileMenu())}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-[#f5f5f7] md:hidden cursor-pointer"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 bg-[#0a0b0e] px-6 pb-8 pt-6 md:hidden"
          >
            <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={() => dispatch(setMobileMenuOpen(false))}
                  className="border-b border-white/8 pb-3 text-lg font-medium text-[#f5f5f7]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2">
                <Button
                  href={cta.url}
                  onClick={() => dispatch(setMobileMenuOpen(false))}
                  className="w-full"
                >
                  {cta.title}
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
