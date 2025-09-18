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
              <stop offset="0%" stopColor="#e84a95" />
              <stop offset="100%" stopColor="#f39c12" />
            </linearGradient>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a759f" />
              <stop offset="100%" stopColor="#76c893" />
            </linearGradient>
            <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f39c12" />
              <stop offset="100%" stopColor="#e76f51" />
            </linearGradient>
             <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2a9d8f" />
              <stop offset="100%" stopColor="#e9c46a" />
            </linearGradient>
          </defs>
         
          <path d="M50 85 L35 60 C 40 65, 45 65, 50 60 C 55 65, 60 65, 65 60 L50 85 Z" fill="url(#grad3)" />
          <path d="M60 65 L80 60 C 75 55, 70 50, 65 45 L60 65 Z" fill="url(#grad4)" />
          <path d="M40 65 L20 60 C 25 55, 30 50, 35 45 L40 65 Z" fill="url(#grad2)" />
          <path d="M50 20 L35 40 C 40 35, 45 35, 50 40 C 55 35, 60 35, 65 40 L50 20 Z" fill="url(#grad1)" />
          <path d="M60 40 L80 35 C 75 30, 70 25, 65 20 L60 40 Z" fill="#f39c12" />
          <path d="M40 40 L20 35 C 25 30, 30 25, 35 20 L40 40 Z" fill="#e84a95" />
          <path d="M50 95 L20 70 C 30 75, 40 75, 50 70 C 60 75, 70 75, 80 70 L50 95 Z" fill="#e76f51" />

          <circle cx="50" cy="50" r="18" fill="white" strokeWidth="2" stroke="url(#grad1)" />
           <text
            x="50"
            y="55"
            fontFamily="serif"
            fontSize="14"
            fill="hsl(var(--primary))"
            textAnchor="middle"
            fontWeight="bold"
          >
            SFGRD
          </text>
        </svg>
        <h1 className="text-xl font-bold font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">
          SAFARGAURD
        </h1>
      </div>
    );
  }
  