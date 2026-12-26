import type { CSSProperties } from "react";
import s from "./BusinessIcon.module.css";

// Line icons for the business types. One hand for all: a 240 box, 6 px round lines in purple, white inside, one teal part.
// "line" is drawn by the scroll and --d says how late it starts; "fill" fades in behind it.
const at = (d: number) => ({ "--d": d }) as CSSProperties;

const icons = {
  restaurants: (
    <>
      <path className={s.teal} d="M74 156a46 42 0 0 1 92 0Z" />
      <g className={s.lid}>
        <path className={s.white} d="M46 156a74 74 0 0 1 148 0Z" />
        <path className={s.line} pathLength={1} d="M46 156a74 74 0 0 1 148 0Z" />
        <circle className={s.line} pathLength={1} style={at(0.25)} cx="120" cy="71" r="9" />
        <path className={s.line} pathLength={1} style={at(0.35)} d="M70 142a51 51 0 0 1 28-34" />
      </g>
      <path className={s.line} pathLength={1} style={at(0.2)} d="M30 158H210M50 158l8 16a8 8 0 0 0 7 4H175a8 8 0 0 0 7-4l8-16" />
    </>
  ),
  shops: (
    <>
      <path className={s.white} d="M56 88H184L195 197a10 10 0 0 1-10 11H55a10 10 0 0 1-10-11Z" />
      <path className={s.line} pathLength={1} d="M56 88H184L195 197a10 10 0 0 1-10 11H55a10 10 0 0 1-10-11Z" />
      <path className={s.line} pathLength={1} style={at(0.2)} d="M86 110V68a34 34 0 0 1 68 0v42" />
      {[82, 97, 107, 122, 137, 147, 160].map((x, i) => (
        <path key={x} className={s.line} pathLength={1} style={{ ...at(0.25 + i * 0.03), strokeWidth: i % 3 === 0 ? 7 : 4 }} d={`M${x} 136V180`} />
      ))}
      <path className={s.beam} d="M70 126V190" />
    </>
  ),
  clothing: (
    <g className={s.hang}>
      <path className={s.white} d="M94 78L54 95 35 136 64 149 71 134V204a7 7 0 0 0 7 7H162a7 7 0 0 0 7-7V134L176 149 205 136 186 95 146 78Q120 104 94 78Z" />
      <path className={s.line} pathLength={1} style={at(0.25)} d="M94 78L120 62 146 78M120 62V52a13 13 0 1 0-13-13" />
      <path className={s.line} pathLength={1} d="M94 78L54 95 35 136 64 149 71 134V204a7 7 0 0 0 7 7H162a7 7 0 0 0 7-7V134L176 149 205 136 186 95 146 78Q120 104 94 78Z" />
      <rect className={s.teal} x="99" y="126" width="42" height="42" rx="12" />
      {["S", "M", "L"].map((size) => <text key={size} className={s.size} x="120" y="156" textAnchor="middle">{size}</text>)}
    </g>
  ),
  hotels: (
    <>
      <rect className={s.white} x="60" y="36" width="120" height="172" rx="10" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const [x, y] = [[82, 58], [110, 58], [138, 58], [82, 94], [110, 94], [138, 94], [82, 130], [138, 130]][i];
        return (
          <g key={i}>
            <rect className={s.lamp} style={{ "--n": (i * 5) % 8 } as CSSProperties} x={x} y={y} width="20" height="22" rx="4" />
            <rect className={s.line} pathLength={1} style={{ ...at(0.25 + i * 0.03), strokeWidth: 4 }} x={x} y={y} width="20" height="22" rx="4" />
          </g>
        );
      })}
      <rect className={s.line} pathLength={1} x="60" y="36" width="120" height="172" rx="10" />
      <path className={s.line} pathLength={1} style={at(0.3)} d="M102 208V174a18 18 0 0 1 36 0v34" />
      <path className={s.line} pathLength={1} style={at(0.15)} d="M28 208H212" />
    </>
  ),
};

export type IconName = keyof typeof icons;

// Drawn by --p, 0 to 1, set on any parent; one part moves inside [data-live].
export const BusinessIcon = ({ name }: { name: IconName }) => <svg viewBox="0 0 240 240" aria-hidden="true">{icons[name]}</svg>;
