
export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          d="M50 2L98 25V75L50 98L2 75V25L50 2Z" 
          stroke="hsl(var(--primary))" 
          strokeWidth="4" 
          fill="hsl(var(--primary) / 0.1)" 
        />
        <path 
          d="M50 15L85 32V68L50 85L15 68V32L50 15Z" 
          stroke="hsl(var(--accent))" 
          strokeWidth="2"
          fill="hsl(var(--accent) / 0.2)"
        />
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
