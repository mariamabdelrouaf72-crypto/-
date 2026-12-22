import { useId } from 'react';

interface MemoLogoProps {
  variant?: 'default' | 'footer';
  size?: 'sm' | 'lg';
}

/**
 * Luxury sea-toned Arabic calligraphic wordmark for "ميمو" on obsidian black.
 * Crafted in Aegean teal, turquoise lagoon, and seafoam aqua gradients, with
 * two miniature sea-colored fish replacing the two dots beneath the letter "ي".
 */
export function MemoLogo({ variant = 'default', size = 'sm' }: MemoLogoProps) {
  const uid = useId().replace(/:/g, '');
  const isFooter = variant === 'footer';
  const isLarge = size === 'lg';

  const holeColor = isFooter ? '#041219' : '#06202B';
  const wordGradId = `memo-sea-word-${uid}`;
  const fishGradId = `memo-sea-fish-${uid}`;
  const waveGradId = `memo-sea-wave-${uid}`;

  return (
    <span
      className="group/memo inline-flex flex-col items-start select-none shrink-0"
      aria-label="ميمو — فسيخ ورنجة"
    >
      <svg
        viewBox="18 14 206 80"
        fill="none"
        role="img"
        aria-label="شعار ميمو الفخم بألوان البحر على خلفية سوداء مع سمكتين صغيرتين مكان نقطتي الياء"
        className={
          isLarge
            ? 'h-28 w-auto sm:h-32 overflow-visible'
            : 'h-11 w-auto overflow-visible'
        }
      >
        <defs>
          {/* Ocean gradient for the Arabic calligraphy on obsidian black */}
          <linearGradient
            id={wordGradId}
            x1="216"
            y1="26"
            x2="24"
            y2="82"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9AF0EC" />
            <stop offset="42%" stopColor="#35B8C0" />
            <stop offset="78%" stopColor="#177E8E" />
            <stop offset="100%" stopColor="#0E5366" />
          </linearGradient>

          {/* Bright seafoam-to-lagoon gradient for the two mini fish dots */}
          <linearGradient
            id={fishGradId}
            x1="126"
            y1="66"
            x2="170"
            y2="80"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#DDFBF9" />
            <stop offset="48%" stopColor="#5CD6D9" />
            <stop offset="100%" stopColor="#1895A3" />
          </linearGradient>

          {/* Subtle translucent wave line gradient */}
          <linearGradient
            id={waveGradId}
            x1="68"
            y1="88"
            x2="196"
            y2="88"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0E5366" stopOpacity="0" />
            <stop offset="30%" stopColor="#35B8C0" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#9AF0EC" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0E5366" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ornamental sea-diamond crown rule on large hero emblem */}
        {isLarge && (
          <g opacity="0.9">
            <line
              x1="72"
              y1="22"
              x2="114"
              y2="22"
              stroke={`url(#${fishGradId})`}
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <path
              d="M121 17.2L125.8 22L121 26.8L116.2 22L121 17.2Z"
              fill={`url(#${fishGradId})`}
            />
            <line
              x1="128"
              y1="22"
              x2="170"
              y2="22"
              stroke={`url(#${fishGradId})`}
              strokeWidth="1"
              strokeOpacity="0.65"
            />
          </g>
        )}

        {/* === ARABIC CALLIGRAPHY: ميمو (Reading Right -> Left) === */}
        <g>
          {/* 1. Initial مـ (Right) + baseline connection */}
          <path
            d="M196 36.5
               C205.5 36.5, 211 42.5, 210 49
               C209 55, 202.5 58.2, 193.5 58.2
               L152 58.2"
            stroke={`url(#${wordGradId})`}
            strokeWidth="8.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M196 36.5
               C186.5 36.5, 181 42.5, 181.5 49.5
               C182 54.8, 186.5 58.2, 193.5 58.2"
            stroke={`url(#${wordGradId})`}
            strokeWidth="7.4"
            strokeLinecap="round"
          />
          <ellipse cx="195.8" cy="47.2" rx="5.2" ry="4.2" fill={holeColor} />

          {/* 2. Medial ـيـ tooth + baseline connection */}
          <path
            d="M150.5 58.2
               C149.8 51.5, 149.5 45.5, 148 40.2
               C146.5 45.5, 146 51.5, 145 58.2
               L112 58.2"
            stroke={`url(#${wordGradId})`}
            strokeWidth="7.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 3. Medial ـمـ (Center-left) + baseline connection */}
          <path
            d="M101 37.2
               C110.2 37.2, 115.2 43, 114.6 49.4
               C114 55, 108 58.2, 99.5 58.2
               L69 58.2"
            stroke={`url(#${wordGradId})`}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M101 37.2
               C92 37.2, 87 43, 87.5 49.5
               C88 54.8, 92.5 58.2, 99.5 58.2"
            stroke={`url(#${wordGradId})`}
            strokeWidth="7.2"
            strokeLinecap="round"
          />
          <ellipse cx="101" cy="47.6" rx="4.9" ry="4" fill={holeColor} />

          {/* 4. Final ـو (Left) — sculpted loop + sweeping tail */}
          <path
            d="M58.5 36.2
               C67.5 36.2, 72.6 42, 71.8 49.2
               C71 55.2, 65.2 58.2, 57.5 58.2
               C50.2 58.2, 46 53.5, 46.5 47.2
               C47 41.2, 51.5 36.2, 58.5 36.2Z"
            stroke={`url(#${wordGradId})`}
            strokeWidth="7.4"
            strokeLinejoin="round"
          />
          <ellipse cx="59.2" cy="47.2" rx="5.1" ry="4.3" fill={holeColor} />
          <path
            d="M70.8 52.8
               C71.5 64, 62.5 74.2, 46.5 77.5
               C38.5 79.1, 31.8 78.6, 26.5 76.2"
            stroke={`url(#${wordGradId})`}
            strokeWidth="7.4"
            strokeLinecap="round"
          />
          {/* Tiny glowing seafoam droplet accent at end of و tail */}
          <circle cx="26.5" cy="76.2" r="2.1" fill={`url(#${fishGradId})`} />
        </g>

        {/* === SIGNATURE: TWO MINIATURE SEA-COLORED FISH AS THE TWO DOTS OF ي === */}
        <g
          className="transition-transform duration-300 ease-out group-hover/memo:translate-y-0.5"
          aria-hidden="true"
        >
          {/* Right mini fish (facing left toward center) */}
          <g transform="translate(150, 69)">
            <path
              d="M0 5.6
                 C3.4 1.3, 9.6 0.9, 13.8 5.6
                 C9.6 10.3, 3.4 9.9, 0 5.6Z"
              fill={`url(#${fishGradId})`}
            />
            <path
              d="M12.6 5.6L18.2 1.8C17.2 4.3, 17.2 6.9, 18.2 9.4L12.6 5.6Z"
              fill={`url(#${fishGradId})`}
            />
            <path d="M5.8 2.2L8.8 0.2L9.4 2.4Z" fill={`url(#${fishGradId})`} />
            <circle cx="4" cy="5.1" r="1.05" fill={holeColor} />
          </g>

          {/* Left mini fish (facing right toward center) */}
          <g transform="translate(145.5, 69) scale(-1, 1)">
            <path
              d="M0 5.6
                 C3.4 1.3, 9.6 0.9, 13.8 5.6
                 C9.6 10.3, 3.4 9.9, 0 5.6Z"
              fill={`url(#${fishGradId})`}
            />
            <path
              d="M12.6 5.6L18.2 1.8C17.2 4.3, 17.2 6.9, 18.2 9.4L12.6 5.6Z"
              fill={`url(#${fishGradId})`}
            />
            <path d="M5.8 2.2L8.8 0.2L9.4 2.4Z" fill={`url(#${fishGradId})`} />
            <circle cx="4" cy="5.1" r="1.05" fill={holeColor} />
          </g>
        </g>

        {/* Delicate flowing sea-wave underline on large hero emblem */}
        {isLarge && (
          <path
            d="M68 88 C86 84.5, 102 91.5, 120 88 C138 84.5, 154 91.5, 172 88 C182 86, 190 87, 196 88"
            stroke={`url(#${waveGradId})`}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        )}
      </svg>
    </span>
  );
}
