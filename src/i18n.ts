import { notFound } from 'next/navigation';

const locales = ['en', 'hi', 'es', 'fr', 'de', 'ta'];

export async function getMessages(locale: string) {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale)) notFound();
 
  return (await import(`./messages/${locale}.json`)).default;
}
