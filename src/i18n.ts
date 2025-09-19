import { getLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

export default async function getRequestConfig() {
  const locale = await getLocale();

  // It's important to use a static path here,
  // so that the bundler can pick up the files.
  let messages;
  try {
    messages = (await import(`./messages/${locale}.json`)).default;
  } catch (error) {
    notFound();
  }

  return {
    locale,
    messages,
  };
}
