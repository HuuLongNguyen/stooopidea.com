type SvgProps = { className?: string };

function RobotCrying({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="200" height="160" fill="#111827" />
      {/* Body */}
      <rect x="70" y="90" width="60" height="50" rx="6" fill="#1f2937" stroke="#374151" strokeWidth="1.5" />
      {/* Head */}
      <rect x="60" y="40" width="80" height="60" rx="8" fill="#1f2937" stroke="#374151" strokeWidth="1.5" />
      {/* Antenna */}
      <line x1="100" y1="40" x2="100" y2="24" stroke="#6366f1" strokeWidth="2" />
      <circle cx="100" cy="20" r="5" fill="#6366f1" />
      {/* Eyes (sad) */}
      <ellipse cx="82" cy="62" rx="8" ry="10" fill="#111827" />
      <ellipse cx="118" cy="62" rx="8" ry="10" fill="#111827" />
      <ellipse cx="82" cy="64" rx="4" ry="5" fill="#6366f1" opacity="0.9" />
      <ellipse cx="118" cy="64" rx="4" ry="5" fill="#6366f1" opacity="0.9" />
      {/* Tears */}
      <ellipse cx="78" cy="76" rx="2" ry="4" fill="#60a5fa" opacity="0.8" />
      <ellipse cx="122" cy="76" rx="2" ry="4" fill="#60a5fa" opacity="0.8" />
      {/* Sad mouth */}
      <path d="M84 84 Q100 78 116 84" stroke="#6b7280" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Arms */}
      <rect x="44" y="94" width="26" height="10" rx="5" fill="#1f2937" stroke="#374151" strokeWidth="1.5" />
      <rect x="130" y="94" width="26" height="10" rx="5" fill="#1f2937" stroke="#374151" strokeWidth="1.5" />
      {/* Legs */}
      <rect x="78" y="138" width="16" height="16" rx="4" fill="#1f2937" stroke="#374151" strokeWidth="1.5" />
      <rect x="106" y="138" width="16" height="16" rx="4" fill="#1f2937" stroke="#374151" strokeWidth="1.5" />
      {/* Error text */}
      <text x="100" y="155" textAnchor="middle" fill="#ef4444" fontSize="8" fontFamily="monospace">ERROR 404: PURPOSE</text>
    </svg>
  );
}

function EmptyCanvas({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="160" fill="#111827" />
      {/* Browser frame */}
      <rect x="20" y="20" width="160" height="120" rx="6" fill="#1f2937" stroke="#374151" strokeWidth="1.5" />
      {/* Browser bar */}
      <rect x="20" y="20" width="160" height="24" rx="6" fill="#374151" />
      <rect x="20" y="32" width="160" height="12" fill="#374151" />
      {/* Dots */}
      <circle cx="36" cy="32" r="4" fill="#ef4444" />
      <circle cx="50" cy="32" r="4" fill="#f59e0b" />
      <circle cx="64" cy="32" r="4" fill="#22c55e" />
      {/* URL bar */}
      <rect x="76" y="26" width="90" height="12" rx="3" fill="#1f2937" />
      <text x="121" y="35" textAnchor="middle" fill="#6b7280" fontSize="6" fontFamily="monospace">localhost:3000</text>
      {/* Hero placeholder lines */}
      <rect x="50" y="58" width="100" height="8" rx="2" fill="#374151" />
      <rect x="65" y="72" width="70" height="6" rx="2" fill="#374151" opacity="0.6" />
      {/* "Projects" section */}
      <rect x="40" y="92" width="34" height="28" rx="3" fill="#374151" opacity="0.5" />
      <rect x="83" y="92" width="34" height="28" rx="3" fill="#374151" opacity="0.5" />
      <rect x="126" y="92" width="34" height="28" rx="3" fill="#374151" opacity="0.5" />
      {/* Sad face on page */}
      <text x="100" y="135" textAnchor="middle" fill="#6b7280" fontSize="7" fontFamily="monospace">[ my 3 projects ]</text>
    </svg>
  );
}

function BlockchainTodo({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="160" fill="#111827" />
      {/* Chain links */}
      {[20, 56, 92, 128, 164].map((x, i) => (
        <g key={i}>
          <rect x={x} y="30" width="28" height="20" rx="10" fill="none" stroke="#f59e0b" strokeWidth="2" />
          {i < 4 && <line x1={x + 28} y1="40" x2={x + 28} y2="40" stroke="#f59e0b" strokeWidth="2" />}
        </g>
      ))}
      {/* Dollar signs falling */}
      <text x="30" y="80" fill="#22c55e" fontSize="12" fontFamily="monospace" opacity="0.9">$40</text>
      <text x="72" y="95" fill="#22c55e" fontSize="10" fontFamily="monospace" opacity="0.7">$40</text>
      <text x="120" y="75" fill="#22c55e" fontSize="11" fontFamily="monospace" opacity="0.8">$40</text>
      <text x="155" y="90" fill="#22c55e" fontSize="9" fontFamily="monospace" opacity="0.6">$40</text>
      {/* Todo items */}
      <rect x="30" y="108" width="140" height="10" rx="2" fill="#1f2937" stroke="#374151" />
      <rect x="34" y="111" width="6" height="4" rx="1" fill="#374151" />
      <rect x="44" y="112" width="60" height="2" rx="1" fill="#6b7280" opacity="0.5" />
      <text x="160" y="119" textAnchor="end" fill="#f59e0b" fontSize="6" fontFamily="monospace">NFT #0001</text>
      <rect x="30" y="124" width="140" height="10" rx="2" fill="#1f2937" stroke="#374151" />
      <rect x="34" y="127" width="6" height="4" rx="1" fill="#22c55e" />
      <rect x="44" y="128" width="40" height="2" rx="1" fill="#6b7280" opacity="0.5" />
      <text x="160" y="135" textAnchor="end" fill="#f59e0b" fontSize="6" fontFamily="monospace">NFT #0002</text>
      {/* Gas fee warning */}
      <text x="100" y="154" textAnchor="middle" fill="#ef4444" fontSize="7" fontFamily="monospace">⚠ Gas: $40.00</text>
    </svg>
  );
}

function ConfusedPet({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="160" fill="#111827" />
      {/* Dog body */}
      <ellipse cx="100" cy="115" rx="40" ry="28" fill="#1f2937" stroke="#374151" strokeWidth="1.5" />
      {/* Dog head */}
      <circle cx="100" cy="75" r="30" fill="#1f2937" stroke="#374151" strokeWidth="1.5" />
      {/* Ears */}
      <ellipse cx="75" cy="60" rx="10" ry="16" fill="#374151" transform="rotate(-15 75 60)" />
      <ellipse cx="125" cy="60" rx="10" ry="16" fill="#374151" transform="rotate(15 125 60)" />
      {/* Eyes */}
      <circle cx="90" cy="72" r="6" fill="#111827" stroke="#6b7280" strokeWidth="1" />
      <circle cx="110" cy="72" r="6" fill="#111827" stroke="#6b7280" strokeWidth="1" />
      <circle cx="91" cy="71" r="2.5" fill="#fbbf24" />
      <circle cx="111" cy="71" r="2.5" fill="#fbbf24" />
      {/* Confused brow */}
      <path d="M85 63 Q90 58 95 63" stroke="#6b7280" strokeWidth="1.5" fill="none" />
      <path d="M105 63 Q113 58 117 62" stroke="#6b7280" strokeWidth="1.5" fill="none" />
      {/* Nose */}
      <ellipse cx="100" cy="82" rx="5" ry="3" fill="#6b7280" />
      {/* Mouth */}
      <path d="M94 88 Q100 92 106 88" stroke="#6b7280" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Tail */}
      <path d="M140 110 Q160 90 155 75" stroke="#374151" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Question marks */}
      <text x="148" y="55" fill="#6366f1" fontSize="16" fontFamily="monospace" fontWeight="bold">?</text>
      <text x="32" y="65" fill="#6366f1" fontSize="12" fontFamily="monospace" fontWeight="bold">?</text>
      {/* Label */}
      <rect x="64" y="146" width="72" height="10" rx="3" fill="#374151" />
      <text x="100" y="154" textAnchor="middle" fill="#fbbf24" fontSize="6.5" fontFamily="monospace">Suggestion: "Biscuit"</text>
    </svg>
  );
}

function SadCart({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="160" fill="#111827" />
      {/* Cart body */}
      <path d="M40 55 L50 55 L65 110 L155 110 L165 70 L58 70" stroke="#6b7280" strokeWidth="2" fill="none" strokeLinejoin="round" />
      {/* Cart items */}
      <rect x="72" y="74" width="20" height="28" rx="2" fill="#374151" />
      <rect x="96" y="78" width="20" height="24" rx="2" fill="#374151" />
      <rect x="120" y="74" width="20" height="28" rx="2" fill="#374151" />
      {/* Instant noodle labels */}
      <text x="82" y="90" textAnchor="middle" fill="#ef4444" fontSize="5.5" fontFamily="monospace">MIT</text>
      <text x="82" y="97" textAnchor="middle" fill="#ef4444" fontSize="5.5" fontFamily="monospace">GORENG</text>
      <text x="106" y="91" textAnchor="middle" fill="#ef4444" fontSize="5.5" fontFamily="monospace">INDOMIE</text>
      <text x="130" y="90" textAnchor="middle" fill="#ef4444" fontSize="5.5" fontFamily="monospace">MÌ</text>
      <text x="130" y="97" textAnchor="middle" fill="#ef4444" fontSize="5.5" fontFamily="monospace">GÓI</text>
      {/* Wheels */}
      <circle cx="85" cy="120" r="8" fill="#1f2937" stroke="#6b7280" strokeWidth="1.5" />
      <circle cx="135" cy="120" r="8" fill="#1f2937" stroke="#6b7280" strokeWidth="1.5" />
      {/* Sentiment label */}
      <rect x="55" y="135" width="90" height="12" rx="3" fill="#1f2937" stroke="#374151" />
      <text x="100" y="144" textAnchor="middle" fill="#ef4444" fontSize="7" fontFamily="monospace">SENTIMENT: DEPRESSED</text>
    </svg>
  );
}

function NapkinMath({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="160" fill="#111827" />
      {/* Napkin */}
      <rect x="30" y="20" width="140" height="110" rx="4" fill="#f9fafb" stroke="#e5e7eb" strokeWidth="1" transform="rotate(-3 100 75)" />
      {/* Crumple lines */}
      <path d="M40 40 Q80 38 120 42" stroke="#d1d5db" strokeWidth="0.5" fill="none" />
      <path d="M35 100 Q75 97 130 102" stroke="#d1d5db" strokeWidth="0.5" fill="none" />
      {/* Math scrawls */}
      <text x="55" y="55" fill="#111827" fontSize="9" fontFamily="monospace">TAM = 🌍×💰</text>
      <text x="48" y="72" fill="#111827" fontSize="8" fontFamily="monospace">ARR = ∞ (trust me)</text>
      <text x="52" y="88" fill="#111827" fontSize="8" fontFamily="monospace">Users = 1B ???</text>
      <text x="44" y="104" fill="#111827" fontSize="8" fontFamily="monospace">Profit = 📈📈📈</text>
      {/* Coffee stain */}
      <ellipse cx="148" cy="65" rx="16" ry="14" fill="#92400e" opacity="0.2" />
      <ellipse cx="148" cy="65" rx="12" ry="10" fill="none" stroke="#92400e" strokeWidth="1" opacity="0.3" />
      {/* Pro badge */}
      <rect x="60" y="118" width="80" height="12" rx="3" fill="#6366f1" />
      <text x="100" y="127" textAnchor="middle" fill="white" fontSize="6.5" fontFamily="monospace">PRO TIER: $49/mo</text>
    </svg>
  );
}

const svgMap: Record<string, React.ComponentType<SvgProps>> = {
  "robot-crying": RobotCrying,
  "empty-canvas": EmptyCanvas,
  "blockchain-todo": BlockchainTodo,
  "confused-pet": ConfusedPet,
  "sad-cart": SadCart,
  "napkin-math": NapkinMath,
};

export default function ProductSvg({
  svgKey,
  className,
}: {
  svgKey: string;
  className?: string;
}) {
  const Svg = svgMap[svgKey];
  if (!Svg) return null;
  return <Svg className={className} />;
}
