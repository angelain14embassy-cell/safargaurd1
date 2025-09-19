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
          d="M83.3333 41.6667C83.3333 66.6667 50 91.6667 50 91.6667C50 91.6667 16.6667 66.6667 16.6667 41.6667C16.6667 27.2458 27.2458 16.6667 41.6667 16.6667C48.4776 16.6667 54.7334 19.5875 59.3992 24.2533L50 33.6525L40.6008 24.2533C35.935 19.5875 29.6792 16.6667 22.8694 16.6667C8.4485 16.6667 -2.13059 27.2458 -2.13059 41.6667C-2.13059 66.6667 50 91.6667 50 91.6667"
          fill="url(#logo-gradient)"
          transform="scale(1.1) translate(-5, -7)"
        />
        <path 
          d="M50 8.33331C26.8333 8.33331 8.33331 26.8333 8.33331 50C8.33331 73.1667 26.8333 91.6667 50 91.6667C73.1667 91.6667 91.6667 73.1667 91.6667 50C91.6667 26.8333 73.1667 8.33331 50 8.33331Z"
          fill="none"
        />
        <path 
          d="M50 31.25C46.2917 31.25 43.75 33.7917 43.75 37.5C43.75 41.2083 50 48.9583 50 48.9583C50 48.9583 56.25 41.2083 56.25 37.5C56.25 33.7917 53.7083 31.25 50 31.25ZM50 41.6667C47.6562 41.6667 45.8333 39.8438 45.8333 37.5C45.8333 35.1562 47.6562 33.3333 50 33.3333C52.3438 33.3333 54.1667 35.1562 54.1667 37.5C54.1667 39.8438 52.3438 41.6667 50 41.6667Z"
          fill="white"
        />
      </svg>
      <h1 className="text-xl font-bold font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">
        Safargaurd
      </h1>
    </div>
  );
}