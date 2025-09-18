
export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
        </defs>
        
        {/* Central mandala design */}
        <path d="M50 10 L60 40 L90 40 L65 60 L75 90 L50 75 L25 90 L35 60 L10 40 L40 40 Z" fill="url(#grad1)" opacity="0.3" />
        <path d="M50 15 L58 40 L85 40 L63 58 L70 85 L50 70 L30 85 L37 58 L15 40 L42 40 Z" fill="url(#grad1)" opacity="0.5" />
        
        {/* Shield outline */}
        <path d="M50 2 C 20 2, 20 40, 50 98 C 80 40, 80 2, 50 2 Z" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" />
        
        {/* Inner text */}
        <text
          x="50"
          y="58"
          fontFamily="sans-serif"
          fontSize="24"
          fill="hsl(var(--primary))"
          textAnchor="middle"
          fontWeight="bold"
        >
          SG
        </text>
      </svg>
      <h1 className="text-xl font-bold font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">
        SAFARGAURD
      </h1>
    </div>
  );
}
