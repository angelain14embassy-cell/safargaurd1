export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="size-10"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M50.0001 8.33331C48.7303 8.33331 47.6667 9.39684 47.6667 10.6666V22.258C47.6667 23.0183 48.1182 23.6881 48.8021 23.9016C57.0729 26.3477 63 34.0253 63 43.1666C63 52.308 57.0729 59.9856 48.8021 62.4317C48.1182 62.6452 47.6667 63.315 47.6667 64.0753V75.6666C47.6667 76.9364 48.7303 77.9999 50.0001 77.9999C70.3546 77.9999 87 60.596 87 43.1666C87 25.7373 70.3546 8.33331 50.0001 8.33331Z"
          fill="url(#logo-gradient)"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M50 8.33331C51.2698 8.33331 52.3334 9.39684 52.3334 10.6666V22.258C52.3334 23.0183 51.8819 23.6881 51.198 23.9016C42.9272 26.3477 37.0001 34.0253 37.0001 43.1666C37.0001 52.308 42.9272 59.9856 51.198 62.4317C51.8819 62.6452 52.3334 63.315 52.3334 64.0753V75.6666C52.3334 76.9364 51.2698 77.9999 50 77.9999C29.6455 77.9999 13.0001 60.596 13.0001 43.1666C13.0001 25.7373 29.6455 8.33331 50 8.33331Z"
          fill="url(#logo-gradient)"
        />
        <circle
          cx="50"
          cy="43.1666"
          r="19.1667"
          fill="white"
          stroke="url(#logo-gradient)"
          strokeWidth="3"
        />
        <text
          x="50%"
          y="46%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill="url(#logo-gradient)"
          fontFamily="Arial, sans-serif"
        >
          SG
        </text>
        <defs>
          <linearGradient
            id="logo-gradient"
            x1="0"
            y1="0"
            x2="100"
            y2="100"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F472B6" />
            <stop offset="0.3" stopColor="#F97316" />
            <stop offset="0.6" stopColor="#10B981" />
            <stop offset="1" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      </svg>
      <h1 className="text-xl font-bold font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">
        SAFARGAURD
      </h1>
    </div>
  );
}
