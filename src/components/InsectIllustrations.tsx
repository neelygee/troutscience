interface InsectIllustrationProps {
  className?: string;
}

export function CaddisflyIllustration({ className = "w-12 h-12" }: InsectIllustrationProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Body */}
      <ellipse cx="50" cy="50" rx="6" ry="18" fill="none" stroke="currentColor" strokeWidth="2" />
      
      {/* Wings - tent-like shape */}
      <path
        d="M 44 38 Q 30 35 22 42 Q 28 50 44 52 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M 56 38 Q 70 35 78 42 Q 72 50 56 52 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      
      {/* Wing veins */}
      <line x1="35" y1="40" x2="30" y2="48" stroke="currentColor" strokeWidth="0.5" />
      <line x1="40" y1="40" x2="38" y2="50" stroke="currentColor" strokeWidth="0.5" />
      <line x1="65" y1="40" x2="70" y2="48" stroke="currentColor" strokeWidth="0.5" />
      <line x1="60" y1="40" x2="62" y2="50" stroke="currentColor" strokeWidth="0.5" />
      
      {/* Antennae */}
      <path d="M 50 32 Q 45 20 40 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M 50 32 Q 55 20 60 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      
      {/* Legs */}
      <line x1="48" y1="45" x2="35" y2="55" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="48" y1="50" x2="30" y2="60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="52" y1="45" x2="65" y2="55" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="52" y1="50" x2="70" y2="60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MayflyIllustration({ className = "w-12 h-12" }: InsectIllustrationProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Body */}
      <ellipse cx="50" cy="48" rx="4" ry="16" fill="none" stroke="currentColor" strokeWidth="2" />
      
      {/* Head */}
      <circle cx="50" cy="30" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
      
      {/* Wings - upright position */}
      <path
        d="M 46 40 Q 35 25 28 20 Q 30 35 44 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M 54 40 Q 65 25 72 20 Q 70 35 56 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      
      {/* Wing veins */}
      <line x1="38" y1="28" x2="35" y2="38" stroke="currentColor" strokeWidth="0.5" />
      <line x1="42" y1="32" x2="40" y2="42" stroke="currentColor" strokeWidth="0.5" />
      <line x1="62" y1="28" x2="65" y2="38" stroke="currentColor" strokeWidth="0.5" />
      <line x1="58" y1="32" x2="60" y2="42" stroke="currentColor" strokeWidth="0.5" />
      
      {/* Tails (cerci) */}
      <path d="M 50 64 L 48 80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 50 64 L 50 82" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 50 64 L 52 80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Legs */}
      <line x1="48" y1="38" x2="38" y2="48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="48" y1="44" x2="35" y2="52" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="52" y1="38" x2="62" y2="48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="52" y1="44" x2="65" y2="52" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MidgeIllustration({ className = "w-12 h-12" }: InsectIllustrationProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Body segments */}
      <ellipse cx="50" cy="45" rx="3" ry="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
      
      {/* Head */}
      <circle cx="50" cy="30" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      
      {/* Wings - small and simple */}
      <ellipse
        cx="40"
        cy="42"
        rx="8"
        ry="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        transform="rotate(-20 40 42)"
      />
      <ellipse
        cx="60"
        cy="42"
        rx="8"
        ry="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        transform="rotate(20 60 42)"
      />
      
      {/* Antennae - feathery */}
      <path d="M 48 28 Q 42 22 38 18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="40" y1="20" x2="38" y2="22" stroke="currentColor" strokeWidth="0.5" />
      <line x1="41" y1="21" x2="39" y2="23" stroke="currentColor" strokeWidth="0.5" />
      
      <path d="M 52 28 Q 58 22 62 18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="60" y1="20" x2="62" y2="22" stroke="currentColor" strokeWidth="0.5" />
      <line x1="59" y1="21" x2="61" y2="23" stroke="currentColor" strokeWidth="0.5" />
      
      {/* Legs - delicate */}
      <line x1="48" y1="40" x2="40" y2="50" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="48" y1="45" x2="38" y2="55" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="52" y1="40" x2="60" y2="50" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="52" y1="45" x2="62" y2="55" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function StoneflyIllustration({ className = "w-12 h-12" }: InsectIllustrationProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Body - segmented and robust */}
      <rect x="46" y="32" width="8" height="36" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      
      {/* Segments */}
      <line x1="46" y1="40" x2="54" y2="40" stroke="currentColor" strokeWidth="1" />
      <line x1="46" y1="48" x2="54" y2="48" stroke="currentColor" strokeWidth="1" />
      <line x1="46" y1="56" x2="54" y2="56" stroke="currentColor" strokeWidth="1" />
      
      {/* Head */}
      <rect x="47" y="26" width="6" height="6" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
      
      {/* Wings - flat along body */}
      <path
        d="M 46 38 L 25 36 L 22 50 L 46 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M 54 38 L 75 36 L 78 50 L 54 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      
      {/* Wing veins */}
      <line x1="30" y1="40" x2="32" y2="52" stroke="currentColor" strokeWidth="0.5" />
      <line x1="35" y1="39" x2="38" y2="54" stroke="currentColor" strokeWidth="0.5" />
      <line x1="70" y1="40" x2="68" y2="52" stroke="currentColor" strokeWidth="0.5" />
      <line x1="65" y1="39" x2="62" y2="54" stroke="currentColor" strokeWidth="0.5" />
      
      {/* Antennae - long */}
      <path d="M 48 26 L 42 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 52 26 L 58 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Cerci (tail filaments) */}
      <path d="M 48 68 L 42 80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 52 68 L 58 80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Legs - strong */}
      <line x1="46" y1="40" x2="32" y2="48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="46" y1="50" x2="30" y2="58" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="46" y1="58" x2="34" y2="68" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="54" y1="40" x2="68" y2="48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="54" y1="50" x2="70" y2="58" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="54" y1="58" x2="66" y2="68" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function DragonflyIllustration({ className = "w-12 h-12" }: InsectIllustrationProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Body - long and slender */}
      <ellipse cx="50" cy="50" rx="3" ry="28" fill="none" stroke="currentColor" strokeWidth="2" />
      
      {/* Head - large */}
      <circle cx="50" cy="20" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      
      {/* Eyes */}
      <circle cx="47" cy="19" r="1.5" fill="currentColor" />
      <circle cx="53" cy="19" r="1.5" fill="currentColor" />
      
      {/* Upper wings */}
      <ellipse
        cx="30"
        cy="35"
        rx="18"
        ry="8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="70"
        cy="35"
        rx="18"
        ry="8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      
      {/* Lower wings */}
      <ellipse
        cx="28"
        cy="48"
        rx="16"
        ry="7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="72"
        cy="48"
        rx="16"
        ry="7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      
      {/* Wing veins */}
      <line x1="20" y1="35" x2="40" y2="35" stroke="currentColor" strokeWidth="0.5" />
      <line x1="60" y1="35" x2="80" y2="35" stroke="currentColor" strokeWidth="0.5" />
      <line x1="18" y1="48" x2="38" y2="48" stroke="currentColor" strokeWidth="0.5" />
      <line x1="62" y1="48" x2="82" y2="48" stroke="currentColor" strokeWidth="0.5" />
      
      {/* Body segments */}
      <line x1="47" y1="35" x2="53" y2="35" stroke="currentColor" strokeWidth="1" />
      <line x1="47" y1="45" x2="53" y2="45" stroke="currentColor" strokeWidth="1" />
      <line x1="47" y1="55" x2="53" y2="55" stroke="currentColor" strokeWidth="1" />
      <line x1="47" y1="65" x2="53" y2="65" stroke="currentColor" strokeWidth="1" />
      
      {/* Legs */}
      <line x1="48" y1="30" x2="40" y2="38" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="52" y1="30" x2="60" y2="38" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function DamselflyIllustration({ className = "w-12 h-12" }: InsectIllustrationProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Body - very slender */}
      <line x1="50" y1="25" x2="50" y2="75" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      
      {/* Head */}
      <circle cx="50" cy="22" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      
      {/* Eyes - separated */}
      <circle cx="47" cy="21" r="1" fill="currentColor" />
      <circle cx="53" cy="21" r="1" fill="currentColor" />
      
      {/* Wings - held together above body */}
      <ellipse
        cx="36"
        cy="38"
        rx="14"
        ry="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        transform="rotate(-15 36 38)"
      />
      <ellipse
        cx="64"
        cy="38"
        rx="14"
        ry="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        transform="rotate(15 64 38)"
      />
      <ellipse
        cx="34"
        cy="48"
        rx="14"
        ry="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        transform="rotate(-15 34 48)"
      />
      <ellipse
        cx="66"
        cy="48"
        rx="14"
        ry="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        transform="rotate(15 66 48)"
      />
      
      {/* Wing veins */}
      <line x1="28" y1="38" x2="44" y2="38" stroke="currentColor" strokeWidth="0.5" />
      <line x1="56" y1="38" x2="72" y2="38" stroke="currentColor" strokeWidth="0.5" />
      
      {/* Body segments */}
      <line x1="48" y1="35" x2="52" y2="35" stroke="currentColor" strokeWidth="1.5" />
      <line x1="48" y1="45" x2="52" y2="45" stroke="currentColor" strokeWidth="1.5" />
      <line x1="48" y1="55" x2="52" y2="55" stroke="currentColor" strokeWidth="1.5" />
      <line x1="48" y1="65" x2="52" y2="65" stroke="currentColor" strokeWidth="1.5" />
      
      {/* Legs */}
      <line x1="48" y1="32" x2="42" y2="38" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="52" y1="32" x2="58" y2="38" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}
