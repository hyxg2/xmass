import React from "react";

const ornaments = [
  [48, 155, "red"], [72, 190, "gold"], [35, 222, "gold"], [60, 252, "red"],
  [82, 280, "red"], [24, 290, "gold"], [48, 322, "gold"], [70, 350, "red"],
  [15, 360, "red"], [91, 230, "gold"], [31, 180, "red"], [56, 205, "gold"]
];

export default function ChristmasTree() {
  return <svg className="tree-svg" viewBox="0 0 120 470" role="img" aria-label="Decorated Christmas tree">
    <defs>
      <linearGradient id="pine" x1="0" x2="1"><stop stopColor="#102c20"/><stop offset=".48" stopColor="#28513a"/><stop offset="1" stopColor="#0a2018"/></linearGradient>
      <radialGradient id="bulb"><stop stopColor="#fff9d8"/><stop offset=".35" stopColor="#f7d783"/><stop offset="1" stopColor="#d49a39"/></radialGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <path d="M60 28 L20 125 L39 119 L8 198 L31 190 L0 275 L35 264 L-5 352 L43 337 L24 398 L96 398 L77 337 L125 352 L85 264 L120 275 L89 190 L112 198 L81 119 L100 125 Z" fill="url(#pine)" stroke="#173b2b" strokeWidth="3"/>
    <path d="M60 395 L60 455" stroke="#65432b" strokeWidth="15"/>
    <path d="M60 50 C18 120 104 150 30 215 S105 285 27 350" fill="none" stroke="#d4aa55" strokeWidth="2.2" opacity=".85"/>
    {Array.from({length:28},(_,i)=><circle key={i} className="tree-light" style={{animationDelay:`${(i%7)*.31}s`}} cx={12+(i*37%96)} cy={90+(i*53%275)} r={2.8+(i%3)*.4} fill="url(#bulb)" filter="url(#glow)"/>)}
    {ornaments.map(([x,y,c],i)=><g key={i}><path d={`M${x} ${y-8}v5`} stroke="#e6c77c"/><circle cx={x} cy={y} r="6.5" fill={c==="red"?"#8c2027":"#c59a45"} stroke="#f0d99c" strokeWidth="1.2"/><ellipse cx={x-2} cy={y-2} rx="1.7" ry="2.6" fill="#fff" opacity=".45"/></g>)}
    <path d="M60 3 L65 17 L80 18 L68 27 L72 42 L60 33 L48 42 L52 27 L40 18 L55 17 Z" fill="#eacb78" stroke="#fff0b9" strokeWidth="1.5" filter="url(#glow)"/>
  </svg>;
}