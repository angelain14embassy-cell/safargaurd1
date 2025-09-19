import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="size-10"
      >
        <defs>
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
        </defs>
        <path
          d="M50 8C26.8 8 8 26.8 8 50C8 73.2 26.8 92 50 92C73.2 92 92 73.2 92 50C92 26.8 73.2 8 50 8ZM50 86C30.1 86 14 69.9 14 50C14 30.1 30.1 14 50 14C69.9 14 86 30.1 86 50C86 69.9 69.9 86 50 86Z"
          fill="url(#logo-gradient)"
        />
        <path
          d="M62.3 35.8C59.5 32.7 54.8 31 50 31C41.7 31 35 37.7 35 46C35 52.1 38.6 57.3 44.1 59.3L56 64.2C61.4 66.4 65 69.9 65 74C65 78.3 61.3 82 56.5 82C51.2 82 46.8 79.5 44.2 75.5L37.7 78.5C41.3 84.9 48.2 89 56.5 89C66.8 89 75 82.3 75 73.5C75 65.2 69.7 59.6 62.3 56.2L50.4 51.3C47.6 50.1 45 48.3 45 45.5C45 42.7 47.2 40 50.5 40C54.1 40 57.5 42.1 59.7 45.5L66.3 42.5C63.7 38.4 59.1 35 53.5 35C48.8 35 44.5 37.3 41.7 40.8"
          transform="translate(-2, -2) scale(1.04)"
          fill="url(#logo-gradient)"
        />
      </svg>
      <h1 className="text-xl font-bold font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">
        Safargaurd
      </h1>
    </div>
  );
}
