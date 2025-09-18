import {createSharedPathnamesNavigation} from 'next-intl/navigation';
 
export const locales = ['en', 'hi', 'es', 'fr', 'de', 'ta'] as const;
 
export const {Link, redirect, usePathname, useRouter} =
  createSharedPathnamesNavigation({locales});
