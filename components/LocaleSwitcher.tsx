'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const locales = ['en', 'ar'];

export default function LocaleSwitcher() {
  const t = useTranslations('LocaleSwitcher');
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();

  const switchLocale = (newLocale: string) => {
    if (newLocale === currentLocale) return;
    const segments = pathname.split('/');
    segments[1] = newLocale; // replace locale segment
    router.push(segments.join('/'));
  };

  return (
    <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
      {locales.map((locale) => {
        const isActive = locale === currentLocale;
        return (
          <motion.div
            key={locale}
            whileTap={{ scale: 0.95 }}
            className="flex-1"
          >
            <Button
              variant={isActive ? 'default' : 'ghost'}
              size="sm"
              onClick={() => switchLocale(locale)}
              aria-label={`Switch to ${t(locale)}`}
              className={`w-full rounded-full transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              {t(locale)}
            </Button>
          </motion.div>
        );
      })}
    </div>
  );
}
