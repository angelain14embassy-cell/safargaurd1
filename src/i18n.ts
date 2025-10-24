import {getLocale, getRequestConfig} from 'next-intl/server';
 
export default getRequestConfig(async () => {
  // Provide a static locale, fetch a user-specific one if required
  const locale = await getLocale();
 
  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default
  };
});