// Mascota SVG del colibrí "Eres UNC" — ilustración vectorial inline
// Diseño: colibrí 3D cartoon con plumas azules y verdes, ojos azules grandes,
// alas abiertas, camiseta blanca con logo circular "ERES UNC"

export function HummingbirdMascot({
  className = '',
  pose = 'hero',
}: {
  className?: string;
  pose?: 'hero' | 'waving';
}) {
  return (
    <svg
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      role="img"
    >
      {/* === ALAS === */}
      {/* Ala izquierda */}
      <ellipse
        cx="60"
        cy="130"
        rx="58"
        ry="28"
        fill="url(#wingGradL)"
        transform="rotate(-25 60 130)"
        opacity="0.92"
      />
      {/* Ala derecha */}
      <ellipse
        cx="220"
        cy={pose === 'waving' ? '110' : '130'}
        rx="58"
        ry="28"
        fill="url(#wingGradR)"
        transform={pose === 'waving' ? 'rotate(45 220 110)' : 'rotate(25 220 130)'}
        opacity="0.92"
      />

      {/* === CUERPO / TORSO === */}
      <ellipse cx="140" cy="185" rx="62" ry="78" fill="url(#bodyGrad)" />

      {/* === CABEZA === */}
      <circle cx="140" cy="100" r="60" fill="url(#headGrad)" />

      {/* Plumas de cabeza — detalles verdes */}
      <ellipse cx="113" cy="52" rx="10" ry="22" fill="#2d7a4f" transform="rotate(-20 113 52)" opacity="0.8" />
      <ellipse cx="140" cy="44" rx="10" ry="24" fill="#1a5c8a" transform="rotate(0 140 44)" opacity="0.8" />
      <ellipse cx="167" cy="52" rx="10" ry="22" fill="#2d7a4f" transform="rotate(20 167 52)" opacity="0.8" />

      {/* === PICO === */}
      <path
        d="M140 145 L108 175 L140 168 L172 175 Z"
        fill="#1a3a5c"
        opacity="0.9"
      />
      {/* Pico delgado — beak */}
      <path
        d="M131 155 Q140 135 149 155"
        stroke="#1a3a5c"
        strokeWidth="3"
        fill="#234e78"
      />

      {/* === OJOS GRANDES === */}
      {/* Ojo izquierdo */}
      <circle cx="112" cy="95" r="20" fill="white" />
      <circle cx="112" cy="95" r="14" fill="url(#eyeGradL)" />
      <circle cx="112" cy="95" r="8" fill="#0d2744" />
      <circle cx="108" cy="91" r="3" fill="white" /> {/* Destello */}

      {/* Ojo derecho */}
      <circle cx="168" cy="95" r="20" fill="white" />
      <circle cx="168" cy="95" r="14" fill="url(#eyeGradR)" />
      <circle cx="168" cy="95" r="8" fill="#0d2744" />
      <circle cx="164" cy="91" r="3" fill="white" /> {/* Destello */}

      {/* Cejas amigables */}
      <path d="M96 74 Q112 68 128 74" stroke="#1a3a5c" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M152 74 Q168 68 184 74" stroke="#1a3a5c" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Sonrisa */}
      <path d="M120 122 Q140 138 160 122" stroke="#1a3a5c" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Mejillas rosadas */}
      <ellipse cx="100" cy="115" rx="12" ry="7" fill="#f9a8d4" opacity="0.4" />
      <ellipse cx="180" cy="115" rx="12" ry="7" fill="#f9a8d4" opacity="0.4" />

      {/* === CAMISETA BLANCA === */}
      <path
        d="M90 175 Q105 165 140 163 Q175 165 190 175 L200 260 Q140 275 80 260 Z"
        fill="white"
        stroke="#e2e8f0"
        strokeWidth="1.5"
      />
      {/* Cuello de camiseta */}
      <path
        d="M118 165 Q140 172 162 165"
        stroke="#cbd5e1"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* === LOGO CIRCULAR "ERES UNC" EN LA CAMISETA === */}
      <circle cx="140" cy="213" r="32" fill="#1a3a5c" />
      <circle cx="140" cy="213" r="28" fill="none" stroke="white" strokeWidth="2" opacity="0.4" />
      {/* Texto "ERES" */}
      <text
        x="140"
        y="208"
        textAnchor="middle"
        fontSize="10"
        fontWeight="800"
        fill="white"
        fontFamily="system-ui, sans-serif"
        letterSpacing="1"
      >
        ERES
      </text>
      {/* Texto "UNC" */}
      <text
        x="140"
        y="222"
        textAnchor="middle"
        fontSize="10"
        fontWeight="800"
        fill="#6ee7b7"
        fontFamily="system-ui, sans-serif"
        letterSpacing="1.5"
      >
        UNC
      </text>

      {/* === PATAS / GARRAS === */}
      <path d="M118 255 Q110 275 100 285 M118 255 Q115 278 118 290 M118 255 Q122 278 130 285" stroke="#1a3a5c" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M162 255 Q170 275 180 285 M162 255 Q165 278 162 290 M162 255 Q158 278 150 285" stroke="#1a3a5c" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* === Si pose es "waving", agregar efecto de saludo === */}
      {pose === 'waving' && (
        <g>
          {/* Mano saludando */}
          <ellipse cx="218" cy="85" rx="16" ry="12" fill="url(#headGrad)" transform="rotate(-30 218 85)" />
          <path d="M208 78 Q218 70 228 78" stroke="#1a3a5c" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      )}

      {/* === GRADIENTES === */}
      <defs>
        <radialGradient id="headGrad" cx="45%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="60%" stopColor="#1d6eb5" />
          <stop offset="100%" stopColor="#1a3a5c" />
        </radialGradient>
        <radialGradient id="bodyGrad" cx="40%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="55%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#2d7a4f" />
        </radialGradient>
        <linearGradient id="wingGradL" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1d6eb5" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="wingGradR" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#2d7a4f" stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id="eyeGradL" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1e40af" />
        </radialGradient>
        <radialGradient id="eyeGradR" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1e40af" />
        </radialGradient>
      </defs>
    </svg>
  );
}
