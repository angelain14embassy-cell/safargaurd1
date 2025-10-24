import {getLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
 
export default async function i18n() {
  const locale = await getLocale();
 
  let messages;
  try {
    messages = (await import(`./messages/${locale}.json`)).default;
  } catch (error) {
    notFound();
  }
 
  return {
    locale,
    messages
  };
}
