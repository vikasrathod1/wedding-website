import React from "react";
// One carved wooden door leaf (left side; the right one is mirrored).
export function Leaf() {
  const panel = (y: number, h: number) => (
    <g>
      <rect x="24" y={y} width="108" height={h} fill="#36000d" />
      <path d={`M24 ${y}h108l-12 12h-84z`} fill="#24000a" /><path d={`M24 ${y + h}h108l-12-12h-84z`} fill="#c2415a" />
      <rect x="36" y={y + 12} width="84" height={h - 24} fill="url(#wood)" stroke="#d8ad55" strokeWidth="2" />
      <path d={`M78 ${y + h / 2 - 22}l20 22-20 22-20-22z`} fill="url(#brass)" /><circle cx="78" cy={y + h / 2} r="6" fill="#800020" />
    </g>
  );
  return (
    <svg viewBox="0 0 150 500" preserveAspectRatio="none" className="h-full w-full">
      <defs>
        <linearGradient id="wood"><stop offset="0" stopColor="#4a0012" /><stop offset=".5" stopColor="#98102f" /><stop offset="1" stopColor="#5c0017" /></linearGradient>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset=".5" stopColor="#c6a15b" /><stop offset="1" stopColor="#6e5120" /></linearGradient>
        <clipPath id="arch"><path d="M0 500V150A150 150 0 0 1 150 0V500Z" /></clipPath>
      </defs>
      <g clipPath="url(#arch)">
        <rect width="150" height="500" fill="url(#wood)" />
        {[30, 60, 90, 120].map(x => <path key={x} d={`M${x} 0V500`} stroke="#36000d" strokeWidth="1.5" />)}
        <path d="M24 152A126 126 0 0 1 132 30V152Z" fill="#36000d" stroke="#d8ad55" strokeWidth="3" />
        {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M132 152L${34 + i * 12} ${120 - i * 20}`} stroke="#c6a15b" strokeWidth="3" />)}
        {panel(176, 120)}{panel(368, 112)}
        {[164, 332, 492].map(y => (
          <g key={y}><rect y={y - 9} width="150" height="18" fill="url(#brass)" />{[14, 44, 74, 104, 134].map(x => <circle key={x} cx={x} cy={y} r="5" fill="url(#brass)" stroke="#4a3510" />)}</g>
        ))}
        {[90, 250, 430].map(y => <path key={y} d={`M0 ${y - 7}h44l14 7-14 7H0z`} fill="#36000d" stroke="#8a6a2c" />)}
        <circle cx="128" cy="320" r="11" fill="url(#brass)" /><circle cx="128" cy="345" r="20" fill="none" stroke="url(#brass)" strokeWidth="7" />
        <rect x="143" width="7" height="500" fill="url(#brass)" />
      </g>
      <path d="M0 500V150A150 150 0 0 1 150 0" fill="none" stroke="#d8ad55" strokeWidth="5" />
    </svg>
  );
}
