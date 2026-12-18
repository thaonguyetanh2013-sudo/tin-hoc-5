import React from 'react';

export type RobotMood = 'happy' | 'guide' | 'thinking' | 'celebrate';

interface RobotMascotProps {
  mood?: RobotMood;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RobotMascot: React.FC<RobotMascotProps> = ({
  mood = 'happy',
  size = 'md',
  className = '',
}) => {
  const dimensions =
    size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-44 h-44' : 'w-24 h-24';

  const antennaColor =
    mood === 'celebrate'
      ? '#F59E0B'
      : mood === 'thinking'
      ? '#8B5CF6'
      : '#38BDF8';

  const cheekColor = mood === 'celebrate' ? '#FCD34D' : '#C4B5FD';

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${dimensions} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        {/* Soft backdrop circle */}
        <circle cx="90" cy="94" r="76" fill="#EDE9FE" />
        <circle cx="90" cy="94" r="64" fill="#DBEAFE" opacity="0.65" />

        {/* Antenna */}
        <rect x="86" y="18" width="8" height="20" rx="4" fill="#3B82F6" />
        <circle cx="90" cy="16" r="9" fill={antennaColor} stroke="#FFFFFF" strokeWidth="3" />

        {/* Ears / Side headphones */}
        <rect x="26" y="64" width="16" height="32" rx="8" fill="#7C3AED" />
        <rect x="138" y="64" width="16" height="32" rx="8" fill="#7C3AED" />
        <rect x="30" y="70" width="6" height="20" rx="3" fill="#FBBF24" />
        <rect x="144" y="70" width="6" height="20" rx="3" fill="#FBBF24" />

        {/* Head shell */}
        <rect
          x="38"
          y="36"
          width="104"
          height="78"
          rx="26"
          fill="#2563EB"
          stroke="#FFFFFF"
          strokeWidth="4"
        />
        {/* Top yellow visor band */}
        <rect x="64" y="40" width="52" height="7" rx="3.5" fill="#FBBF24" />

        {/* Face screen */}
        <rect x="49" y="52" width="82" height="50" rx="16" fill="#0F172A" />

        {/* Cheeks */}
        <circle cx="60" cy="86" r="5" fill={cheekColor} opacity="0.7" />
        <circle cx="120" cy="86" r="5" fill={cheekColor} opacity="0.7" />

        {/* Eyes based on mood */}
        {mood === 'celebrate' ? (
          <>
            <path
              d="M64 74 C67 67, 75 67, 78 74"
              stroke="#FBBF24"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M102 74 C105 67, 113 67, 116 74"
              stroke="#FBBF24"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </>
        ) : mood === 'thinking' ? (
          <>
            <circle cx="71" cy="72" r="7" fill="#38BDF8" />
            <circle cx="73" cy="70" r="2.5" fill="#FFFFFF" />
            <rect x="101" y="69" width="15" height="5" rx="2.5" fill="#C4B5FD" />
          </>
        ) : (
          <>
            <circle cx="71" cy="72" r="7.5" fill="#38BDF8" />
            <circle cx="73.5" cy="69.5" r="2.8" fill="#FFFFFF" />
            <circle cx="109" cy="72" r="7.5" fill="#38BDF8" />
            <circle cx="111.5" cy="69.5" r="2.8" fill="#FFFFFF" />
          </>
        )}

        {/* Mouth based on mood */}
        {mood === 'thinking' ? (
          <path
            d="M82 88 Q90 84 98 88"
            stroke="#FBBF24"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M78 85 Q90 96 102 85"
            stroke="#FBBF24"
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}

        {/* Neck */}
        <rect x="78" y="114" width="24" height="10" rx="4" fill="#64748B" />

        {/* Body */}
        <rect
          x="48"
          y="122"
          width="84"
          height="46"
          rx="18"
          fill="#3B82F6"
          stroke="#FFFFFF"
          strokeWidth="4"
        />

        {/* Chest badge / folder emblem */}
        <rect x="70" y="132" width="40" height="26" rx="8" fill="#EDE9FE" />
        <path
          d="M78 139 H86 L89 142 H102 C103.1 142 104 142.9 104 144 V151 C104 152.1 103.1 153 102 153 H78 C76.9 153 76 152.1 76 151 V141 C76 139.9 76.9 139 78 139 Z"
          fill="#F59E0B"
        />

        {/* Left & Right arms */}
        {mood === 'guide' || mood === 'celebrate' ? (
          <>
            <rect
              x="25"
              y="108"
              width="20"
              height="12"
              rx="6"
              transform="rotate(-28 25 108)"
              fill="#7C3AED"
            />
            <circle cx="24" cy="108" r="7" fill="#FBBF24" />
            <rect
              x="135"
              y="128"
              width="20"
              height="12"
              rx="6"
              transform="rotate(20 135 128)"
              fill="#7C3AED"
            />
            <circle cx="156" cy="138" r="7" fill="#FBBF24" />
          </>
        ) : (
          <>
            <rect
              x="26"
              y="128"
              width="20"
              height="12"
              rx="6"
              transform="rotate(-15 26 128)"
              fill="#7C3AED"
            />
            <circle cx="25" cy="136" r="6.5" fill="#FBBF24" />
            <rect
              x="134"
              y="124"
              width="20"
              height="12"
              rx="6"
              transform="rotate(15 134 124)"
              fill="#7C3AED"
            />
            <circle cx="155" cy="136" r="6.5" fill="#FBBF24" />
          </>
        )}
      </svg>
    </div>
  );
};
