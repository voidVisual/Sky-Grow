import Image from 'next/image';
import { logoTracePaths } from './logoTracePaths.js';

export default function Logo({ iconOnly = false, light = false, animated = false }) {
  return (
    <a className={`brand ${light ? 'brand-light' : ''}`} href="#home" aria-label="Sky Grow Enterprises home">
      <span className="brand-disc" aria-hidden="true">
        <Image className="brand-mark" src="/ce2d7484-d3b3-4582-9941-041b13dc23f5.png" alt="" width={48} height={48} priority />
      </span>
      {animated && <svg className="brand-draw" viewBox="0 0 1254 1254" aria-hidden="true" focusable="false">
        {logoTracePaths.map((path) => <path key={path.className} className={path.className} pathLength="1" d={path.d} />)}
      </svg>}
      {!iconOnly && <span className="brand-name"><strong>SKY GROW</strong><small>ENTERPRISES</small></span>}
    </a>
  );
}
