import { useId } from 'react';
import { PATH_FOLHA } from '../../dados/marca';
import './SimboloS3DSvg.css';

/** "S" com volume em SVG puro. Usado enquanto a cena 3D carrega ou quando não há WebGL. */
export default function SimboloS3DSvg({ className = '' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`simbolo-3d ${className}`} viewBox="-4 -4 110 110" aria-hidden="true">
      <defs>
        <path id={`${id}-f`} d={PATH_FOLHA} />
        <linearGradient id={`${id}-gd`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#4A4A50" />
          <stop offset="0.55" stopColor="#1F1F22" />
          <stop offset="1" stopColor="#0E0E10" />
        </linearGradient>
        <linearGradient id={`${id}-gc`} x1="1" y1="1" x2="0.3" y2="0">
          <stop offset="0" stopColor="#A9C0DE" />
          <stop offset="0.5" stopColor="#7495BF" />
          <stop offset="1" stopColor="#4E6E98" />
        </linearGradient>
        <linearGradient id={`${id}-hl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".45" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <use href={`#${id}-f`} fill="#000" opacity=".2" transform="translate(3 6)" />
      <use href={`#${id}-f`} fill="#050506" transform="translate(1.6 2.6)" />
      <use href={`#${id}-f`} fill={`url(#${id}-gd)`} />
      <use href={`#${id}-f`} fill={`url(#${id}-hl)`} />
      <g transform="rotate(180 50 50)">
        <use href={`#${id}-f`} fill="#000" opacity=".2" transform="translate(-3 -6)" />
        <use href={`#${id}-f`} fill="#33496A" transform="translate(-1.6 -2.6)" />
        <use href={`#${id}-f`} fill={`url(#${id}-gc)`} />
      </g>
    </svg>
  );
}
