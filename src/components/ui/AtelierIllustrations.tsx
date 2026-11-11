import React from "react";

interface IllustrationProps {
  className?: string;
  size?: number;
}

/**
 * Empty Atelier Bag / Cart Illustration
 * Artisan mannequin dress form draped in flowing silk ribbon with floral vine flourishes
 */
export const EmptyBagIllustration: React.FC<IllustrationProps> = ({
  className = "w-48 h-48",
  size,
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={size ? { width: size, height: size } : undefined}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="blushGrad" x1="40" y1="20" x2="200" y2="220" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FCE8EF" stopOpacity="0.8" />
        <stop offset="0.5" stopColor="#F9D0DC" stopOpacity="0.4" />
        <stop offset="1" stopColor="#FFF0F2" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="roseRibbon" x1="70" y1="60" x2="170" y2="180" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C2556F" />
        <stop offset="0.6" stopColor="#EAA5B8" />
        <stop offset="1" stopColor="#AB455D" />
      </linearGradient>
      <linearGradient id="goldAcc" x1="100" y1="30" x2="140" y2="210" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E2C366" />
        <stop offset="0.5" stopColor="#D4AF37" />
        <stop offset="1" stopColor="#C5A059" />
      </linearGradient>
      <filter id="softGlow" x="0" y="0" width="240" height="240" filterUnits="userSpaceOnUse">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Background Soft Aureole */}
    <circle cx="120" cy="120" r="92" fill="url(#blushGrad)" />
    <circle cx="120" cy="120" r="91.5" stroke="#F4C2D0" strokeWidth="1" strokeDasharray="4 4" />

    {/* Elegant Mannequin Neck Finial */}
    <path
      d="M120 40C123.314 40 126 37.3137 126 34C126 30.6863 123.314 28 120 28C116.686 28 114 30.6863 114 34C114 37.3137 116.686 40 120 40Z"
      fill="url(#goldAcc)"
    />
    <path d="M120 40V48" stroke="url(#goldAcc)" strokeWidth="2.5" strokeLinecap="round" />

    {/* Mannequin Neck Collar */}
    <path
      d="M112 48C114.5 49 125.5 49 128 48C129 52 131 55 133 58C127 59.5 113 59.5 107 58C109 55 111 52 112 48Z"
      fill="#F9D0DC"
      stroke="#DF829B"
      strokeWidth="1.2"
    />

    {/* Couturier Dress Form Torso */}
    <path
      d="M107 58C102 68 96 82 98 102C100 114 105 120 108 127C110 132 112 136 113 144H127C128 136 130 132 132 127C135 120 140 114 142 102C144 82 138 68 133 58C125 59.5 115 59.5 107 58Z"
      fill="#FFFFFF"
      stroke="#DF829B"
      strokeWidth="1.5"
    />

    {/* Tailor's Contour Draping Lines */}
    <path d="M120 59V144" stroke="#F4C2D0" strokeWidth="1" strokeDasharray="3 3" />
    <path d="M102 96C112 100 128 100 138 96" stroke="#F4C2D0" strokeWidth="1" strokeLinecap="round" />
    <path d="M107 122C114 125 126 125 133 122" stroke="#F4C2D0" strokeWidth="1" strokeLinecap="round" />

    {/* Draped Silk Ribbon flowing across the waist */}
    <path
      d="M92 106C108 94 132 118 148 108C154 104 158 116 150 124C134 140 106 128 88 134C82 136 86 112 92 106Z"
      fill="url(#roseRibbon)"
      opacity="0.9"
    />

    {/* Flowing Ribbon Tails */}
    <path
      d="M128 126C134 142 144 156 142 174C140 186 132 192 136 198"
      stroke="url(#roseRibbon)"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M122 130C116 148 112 162 116 178C118 186 124 190 120 196"
      stroke="url(#roseRibbon)"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />

    {/* Mannequin Stand Pole & Ornate Tripod Base */}
    <path d="M120 144V202" stroke="url(#goldAcc)" strokeWidth="2.5" strokeLinecap="round" />
    <path
      d="M120 202L98 218M120 202L142 218M120 200V220"
      stroke="url(#goldAcc)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="98" cy="218" r="2.5" fill="url(#goldAcc)" />
    <circle cx="142" cy="218" r="2.5" fill="url(#goldAcc)" />
    <circle cx="120" cy="220" r="2.5" fill="url(#goldAcc)" />

    {/* Floating Atelier Sparkles & Petals */}
    <path
      d="M62 76C63 80 66 82 70 82C66 82 63 85 62 89C61 85 58 82 54 82C58 82 61 80 62 76Z"
      fill="url(#goldAcc)"
    />
    <path
      d="M178 68C179 71 181 72 184 72C181 72 179 74 178 77C177 74 175 72 172 72C175 72 177 71 178 68Z"
      fill="url(#goldAcc)"
    />
    <path
      d="M182 144C183 147 185 149 188 149C185 149 183 151 182 154C181 151 179 149 176 149C179 149 181 147 182 144Z"
      fill="url(#roseRibbon)"
    />
    {/* Floating Petal */}
    <path
      d="M58 138C58 138 68 140 70 148C68 152 60 152 56 148C54 144 56 140 58 138Z"
      fill="#F9D0DC"
      stroke="#DF829B"
      strokeWidth="0.8"
    />
  </svg>
);

/**
 * Empty Wishlist Illustration
 * Intimate jewelry keepsake box with heart locket, silk bow, and floating rose blossoms
 */
export const EmptyWishlistIllustration: React.FC<IllustrationProps> = ({
  className = "w-48 h-48",
  size,
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={size ? { width: size, height: size } : undefined}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="wishBlush" x1="40" y1="30" x2="200" y2="210" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFF0F2" />
        <stop offset="0.6" stopColor="#FCE8EF" />
        <stop offset="1" stopColor="#F9D0DC" stopOpacity="0.5" />
      </linearGradient>
      <linearGradient id="heartRose" x1="90" y1="70" x2="150" y2="150" gradientUnits="userSpaceOnUse">
        <stop stopColor="#DF829B" />
        <stop offset="0.5" stopColor="#C2556F" />
        <stop offset="1" stopColor="#8E2F4A" />
      </linearGradient>
      <linearGradient id="goldSheen" x1="90" y1="80" x2="150" y2="180" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F6E7B4" />
        <stop offset="0.5" stopColor="#D4AF37" />
        <stop offset="1" stopColor="#A88B2A" />
      </linearGradient>
    </defs>

    {/* Ambient Backdrop */}
    <circle cx="120" cy="120" r="92" fill="url(#wishBlush)" />
    <circle cx="120" cy="120" r="91.5" stroke="#F4C2D0" strokeWidth="1" strokeDasharray="3 3" />

    {/* Luxury Keepsake Box Base */}
    <rect
      x="64"
      y="118"
      width="112"
      height="64"
      rx="14"
      fill="#FFFFFF"
      stroke="#DF829B"
      strokeWidth="1.5"
    />
    {/* Box Gold Trim */}
    <line x1="64" y1="134" x2="176" y2="134" stroke="url(#goldSheen)" strokeWidth="1.5" />

    {/* Open Hinged Lid (Angled Perspective) */}
    <path
      d="M60 118L76 72C78 68 82 66 86 66H154C158 66 162 68 164 72L180 118H60Z"
      fill="#FDF4F7"
      stroke="#DF829B"
      strokeWidth="1.5"
    />
    {/* Interior Velvet Lining Shadow */}
    <path
      d="M74 116L85 82H155L166 116H74Z"
      fill="#F9D0DC"
      opacity="0.6"
    />

    {/* Centered Floating Heart Locket with Sparkling Stone */}
    <g transform="translate(120, 102)">
      <path
        d="M0 24C-22 8 -24 -12 -12 -20C-4 -25 0 -16 0 -16C0 -16 4 -25 12 -20C24 -12 22 8 0 24Z"
        fill="url(#heartRose)"
        stroke="url(#goldSheen)"
        strokeWidth="1.8"
      />
      {/* Facet Light reflection */}
      <path
        d="M-8 -14C-4 -18 0 -12 0 -12"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Central Diamond Star */}
      <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" />
    </g>

    {/* Delicate Silk Bow on Box */}
    <path
      d="M120 134C114 126 98 124 102 136C104 142 116 138 120 134Z"
      fill="#EAA5B8"
      stroke="#C2556F"
      strokeWidth="1"
    />
    <path
      d="M120 134C126 126 142 124 138 136C136 142 124 138 120 134Z"
      fill="#EAA5B8"
      stroke="#C2556F"
      strokeWidth="1"
    />
    <circle cx="120" cy="134" r="3" fill="url(#goldSheen)" />

    {/* Hanging Ribbon Strands */}
    <path
      d="M117 136C112 144 114 154 110 162"
      stroke="#C2556F"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M123 136C128 144 126 156 130 164"
      stroke="#C2556F"
      strokeWidth="1.5"
      strokeLinecap="round"
    />

    {/* Floating Botanicals & Sparkles */}
    <path
      d="M180 62C181 65 183 67 186 67C183 67 181 69 180 72C179 69 177 67 174 67C177 67 179 65 180 62Z"
      fill="url(#goldSheen)"
    />
    <path
      d="M58 88C59 91 61 93 64 93C61 93 59 95 58 98C57 95 55 93 52 93C55 93 57 91 58 88Z"
      fill="url(#goldSheen)"
    />
    <circle cx="188" cy="148" r="2" fill="#E2C366" />
    <circle cx="52" cy="142" r="2.5" fill="#EAA5B8" />
  </svg>
);

/**
 * 404 Page Not Found Illustration
 * Architectural Couture Gateway with needle, thread, and celestial flourishes
 */
export const NotFoundIllustration: React.FC<IllustrationProps> = ({
  className = "w-52 h-52",
  size,
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={size ? { width: size, height: size } : undefined}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="archGrad" x1="120" y1="20" x2="120" y2="220" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFF0F2" />
        <stop offset="0.7" stopColor="#FCE8EF" />
        <stop offset="1" stopColor="#F9D0DC" stopOpacity="0.4" />
      </linearGradient>
      <linearGradient id="goldArch" x1="60" y1="40" x2="180" y2="200" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E2C366" />
        <stop offset="0.5" stopColor="#D4AF37" />
        <stop offset="1" stopColor="#C5A059" />
      </linearGradient>
    </defs>

    {/* Circular Glow */}
    <circle cx="120" cy="120" r="95" fill="url(#archGrad)" />

    {/* Luxury Atelier Archway */}
    <path
      d="M72 208V116C72 89.49 93.49 68 120 68C146.51 68 168 89.49 168 116V208"
      stroke="url(#goldArch)"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M80 208V118C80 95.91 97.91 78 120 78C142.09 78 160 95.91 160 118V208"
      stroke="#F4C2D0"
      strokeWidth="1"
      strokeDasharray="4 4"
      fill="none"
    />

    {/* Ornate Arch Keystones */}
    <circle cx="120" cy="68" r="4" fill="url(#goldArch)" />
    <circle cx="72" cy="116" r="3" fill="url(#goldArch)" />
    <circle cx="168" cy="116" r="3" fill="url(#goldArch)" />

    {/* Floating Golden Needle & Looping Silk Thread forming "404" */}
    <g transform="translate(120, 136)">
      {/* Golden Thread Needle */}
      <path
        d="M26 -38L-22 34"
        stroke="url(#goldArch)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="24" cy="-35" r="1.5" fill="#FFFFFF" />

      {/* Looping Silk Thread that gracefully sketches an infinity / ribbon shape */}
      <path
        d="M24 -35C40 -45 52 -20 38 -5C22 12 -4 8 -18 24C-30 38 -15 50 2 42C18 34 25 18 10 8"
        stroke="#C2556F"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 1"
        fill="none"
      />

      {/* Center 404 Text in Haute Couture Serif */}
      <text
        x="0"
        y="12"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, serif"
        fontSize="34"
        fontWeight="300"
        letterSpacing="3"
        fill="#2B2024"
      >
        404
      </text>
    </g>

    {/* Ground Baseline Pillars */}
    <path d="M60 208H180" stroke="url(#goldArch)" strokeWidth="2" strokeLinecap="round" />
    <path d="M68 213H172" stroke="#DF829B" strokeWidth="1" strokeLinecap="round" />

    {/* Sparkle Stars */}
    <path
      d="M120 34C121 38 123 40 127 40C123 40 121 42 120 46C119 42 117 40 113 40C117 40 119 38 120 34Z"
      fill="url(#goldArch)"
    />
    <path
      d="M62 76C63 79 65 81 68 81C65 81 63 83 62 86C61 83 59 81 56 81C59 81 61 79 62 76Z"
      fill="url(#goldArch)"
    />
    <path
      d="M178 76C179 79 181 81 184 81C181 81 179 83 178 86C177 83 175 81 172 81C175 81 177 79 178 76Z"
      fill="url(#goldArch)"
    />
  </svg>
);

/**
 * 500 Runtime Error Illustration
 * Golden embroidery shears, delicate silk skein, and re-weaving needle
 */
export const ErrorIllustration: React.FC<IllustrationProps> = ({
  className = "w-52 h-52",
  size,
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={size ? { width: size, height: size } : undefined}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="errGlow" x1="30" y1="30" x2="210" y2="210" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFF0F2" />
        <stop offset="0.6" stopColor="#FCE8EF" />
        <stop offset="1" stopColor="#FFE4E8" stopOpacity="0.4" />
      </linearGradient>
      <linearGradient id="goldShears" x1="60" y1="50" x2="180" y2="190" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F6E7B4" />
        <stop offset="0.5" stopColor="#D4AF37" />
        <stop offset="1" stopColor="#B38F2E" />
      </linearGradient>
    </defs>

    {/* Backdrop */}
    <circle cx="120" cy="120" r="92" fill="url(#errGlow)" />
    <circle cx="120" cy="120" r="91.5" stroke="#DF829B" strokeWidth="1" strokeDasharray="4 4" />

    {/* Embroidery Wooden Hoop Outer Ring */}
    <circle cx="120" cy="120" r="76" stroke="#D3768D" strokeWidth="4" />
    <circle cx="120" cy="120" r="73" stroke="#FCE8EF" strokeWidth="1.5" />

    {/* Hoop Top Brass Fastener screw */}
    <rect x="115" y="38" width="10" height="9" rx="2" fill="url(#goldShears)" />
    <line x1="120" y1="35" x2="120" y2="47" stroke="#A88B2A" strokeWidth="1.5" />

    {/* Golden Tailor's Stork Shears */}
    <g transform="translate(120, 115) rotate(-28)">
      {/* Left Blade */}
      <path
        d="M-22 42C-15 35 -10 12 -4 -30C-2 -38 0 -44 0 -44C0 -44 2 -38 4 -30C10 12 15 35 22 42"
        fill="url(#goldShears)"
        stroke="#8E2F4A"
        strokeWidth="1.2"
      />
      {/* Pivot Screw */}
      <circle cx="0" cy="-6" r="3.5" fill="#8E2F4A" />
      <circle cx="0" cy="-6" r="1.5" fill="#FFFFFF" />

      {/* Finger Loop Left */}
      <circle cx="-16" cy="48" r="10" stroke="url(#goldShears)" strokeWidth="3" fill="none" />
      {/* Finger Loop Right */}
      <circle cx="16" cy="48" r="10" stroke="url(#goldShears)" strokeWidth="3" fill="none" />
    </g>

    {/* Looped Mulberry Silk Thread with Needle waiting to re-sew */}
    <path
      d="M68 132C78 160 110 168 136 156C160 144 174 162 164 176"
      stroke="#C2556F"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M136 156L148 140"
      stroke="url(#goldShears)"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Floating Golden Sparks */}
    <path
      d="M62 76C63 79 65 81 68 81C65 81 63 83 62 86C61 83 59 81 56 81C59 81 61 79 62 76Z"
      fill="url(#goldShears)"
    />
    <path
      d="M176 80C177 83 179 85 182 85C179 85 177 87 176 90C175 87 173 85 170 85C173 85 175 83 176 80Z"
      fill="url(#goldShears)"
    />
  </svg>
);

/**
 * Empty Catalog / Search Filter Illustration
 * Ornate vintage loupe / magnifier revealing lace weave
 */
export const EmptySearchIllustration: React.FC<IllustrationProps> = ({
  className = "w-44 h-44",
  size,
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={size ? { width: size, height: size } : undefined}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="searchBlush" x1="40" y1="40" x2="200" y2="200" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFF0F2" />
        <stop offset="0.6" stopColor="#FCE8EF" />
        <stop offset="1" stopColor="#F9D0DC" stopOpacity="0.5" />
      </linearGradient>
      <linearGradient id="goldLoupe" x1="70" y1="60" x2="170" y2="180" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F6E7B4" />
        <stop offset="0.5" stopColor="#D4AF37" />
        <stop offset="1" stopColor="#A88B2A" />
      </linearGradient>
    </defs>

    <circle cx="120" cy="120" r="92" fill="url(#searchBlush)" />
    <circle cx="120" cy="120" r="91.5" stroke="#F4C2D0" strokeWidth="1" strokeDasharray="3 3" />

    {/* Loupe Lens Outer Rim */}
    <circle cx="106" cy="106" r="48" stroke="url(#goldLoupe)" strokeWidth="4.5" fill="#FFFFFF" />
    <circle cx="106" cy="106" r="43" stroke="#F9D0DC" strokeWidth="1" strokeDasharray="2 2" fill="#FFF7F8" />

    {/* Lace Texture Weave Inside Lens */}
    <path
      d="M80 94C90 84 102 98 114 88C124 80 134 94 138 90"
      stroke="#DF829B"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeDasharray="2 2"
    />
    <path
      d="M74 108C86 100 96 114 108 106C120 98 128 112 136 106"
      stroke="#DF829B"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeDasharray="2 2"
    />
    <path
      d="M82 122C92 114 102 128 114 120C124 114 132 124 136 120"
      stroke="#DF829B"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeDasharray="2 2"
    />

    {/* Center Delicate Botanical Silhouette */}
    <path
      d="M106 120C106 100 114 90 114 90C114 90 100 96 98 112"
      stroke="#C2556F"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    {/* Loupe Handle */}
    <path
      d="M142 142L182 182"
      stroke="url(#goldLoupe)"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <path
      d="M152 152L178 178"
      stroke="#FCE8EF"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="186" cy="186" r="5" fill="url(#goldLoupe)" />

    {/* Floating Star */}
    <path
      d="M58 72C59 75 61 77 64 77C61 77 59 79 58 82C57 79 55 77 52 77C55 77 57 75 58 72Z"
      fill="url(#goldLoupe)"
    />
  </svg>
);

/**
 * Empty Orders History Illustration
 * Handcrafted keepsake boutique parcel wrapped in silk grosgrain ribbon with wax stamp
 */
export const EmptyOrdersIllustration: React.FC<IllustrationProps> = ({
  className = "w-48 h-48",
  size,
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={size ? { width: size, height: size } : undefined}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="orderGrad" x1="40" y1="30" x2="200" y2="210" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFF0F2" />
        <stop offset="0.6" stopColor="#FCE8EF" />
        <stop offset="1" stopColor="#F9D0DC" stopOpacity="0.4" />
      </linearGradient>
      <linearGradient id="boxRose" x1="70" y1="80" x2="170" y2="180" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C2556F" />
        <stop offset="1" stopColor="#8E2F4A" />
      </linearGradient>
      <linearGradient id="goldWax" x1="110" y1="120" x2="130" y2="140" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F6E7B4" />
        <stop offset="0.5" stopColor="#D4AF37" />
        <stop offset="1" stopColor="#A88B2A" />
      </linearGradient>
    </defs>

    <circle cx="120" cy="120" r="92" fill="url(#orderGrad)" />
    <circle cx="120" cy="120" r="91.5" stroke="#F4C2D0" strokeWidth="1" strokeDasharray="3 3" />

    {/* Luxury Archival Keepsake Parcel */}
    <rect
      x="62"
      y="90"
      width="116"
      height="82"
      rx="12"
      fill="#FFFFFF"
      stroke="#DF829B"
      strokeWidth="1.5"
    />

    {/* Parcel Lid Edge */}
    <path
      d="M58 108C58 104 62 100 66 100H174C178 100 182 104 182 108V114H58V108Z"
      fill="#FDF4F7"
      stroke="#DF829B"
      strokeWidth="1.2"
    />

    {/* Silk Ribbon Cross Wraps */}
    <line x1="120" y1="100" x2="120" y2="172" stroke="url(#boxRose)" strokeWidth="5" />
    <line x1="62" y1="136" x2="178" y2="136" stroke="url(#boxRose)" strokeWidth="5" />

    {/* Wax Atelier Seal Stamp */}
    <circle cx="120" cy="136" r="13" fill="url(#goldWax)" stroke="#A88B2A" strokeWidth="1" />
    <circle cx="120" cy="136" r="10" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="2 2" fill="none" />
    {/* Monogram "R" in Seal */}
    <text
      x="120"
      y="140"
      textAnchor="middle"
      fontFamily="Cormorant Garamond, serif"
      fontSize="12"
      fontWeight="600"
      fill="#451020"
    >
      R
    </text>

    {/* Ribbon Bow on top */}
    <path
      d="M120 100C112 88 94 88 100 102C104 108 116 104 120 100Z"
      fill="#DF829B"
      stroke="#C2556F"
      strokeWidth="1.2"
    />
    <path
      d="M120 100C128 88 146 88 140 102C136 108 124 104 120 100Z"
      fill="#DF829B"
      stroke="#C2556F"
      strokeWidth="1.2"
    />

    {/* Sparkles */}
    <path
      d="M182 72C183 75 185 77 188 77C185 77 183 79 182 82C181 79 179 77 176 77C179 77 181 75 182 72Z"
      fill="url(#goldWax)"
    />
    <path
      d="M56 82C57 85 59 87 62 87C59 87 57 89 56 92C55 89 53 87 50 87C53 87 55 85 56 82Z"
      fill="url(#goldWax)"
    />
  </svg>
);
