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
          d="M50 8.33331C70.8333 8.33331 91.6667 20.8333 91.6667 41.6666C91.6667 62.5 50 91.6666 50 91.6666C50 91.6666 8.33334 62.5 8.33334 41.6666C8.33334 20.8333 29.1667 8.33331 50 8.33331Z"
          fill="url(#logo-gradient)"
        />
        <path
          d="M50 30C52.7614 30 55 32.2386 55 35C55 37.0953 53.7663 38.8683 52.0818 39.5841L50 55L47.9182 39.5841C46.2337 38.8683 45 37.0953 45 35C45 32.2386 47.2386 30 50 30Z"
          fill="white"
          opacity="0.8"
        />
        <circle cx="50" cy="35" r="4" fill="hsl(var(--background))" />
        <circle cx="50" cy="35" r="2.5" fill="hsl(var(--primary))" />
      </svg>
      <h1 className="text-xl font-bold font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">
        Safargaurd
      </h1>
    </div>
  );
}
