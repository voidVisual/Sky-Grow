"use client";

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function AccordionGallery({ items, defaultIndex = 2, expandRatio = 0.52 }) {
  const [activeIndex, setActiveIndex] = useState(Math.min(defaultIndex, Math.max(0, items.length - 1)));
  if (!items.length) return null;

  const restBasis = (1 - expandRatio) / Math.max(1, items.length - 1);
  const gapTotal = Math.max(0, items.length - 1) * 10;
  const columns = items.map((_, index) => `calc((100% - ${gapTotal}px) * ${index === activeIndex ? expandRatio : restBasis})`).join(' ');
  return <div className="accordion-gallery" style={{ gridTemplateColumns: columns }} aria-label="Selected Sky Grow projects">
    {items.map((item, index) => {
      const active = index === activeIndex;
      return <article className={`accordion-panel${active ? ' is-active' : ''}`} key={item.title}>
        <button className="accordion-panel-button" type="button" aria-pressed={active} aria-label={`${item.title}, ${item.scope}${active ? ', selected' : ', reveal project'}`} onMouseEnter={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)} onClick={() => setActiveIndex(index)}>
          <Image src={item.image} alt={`Representative architectural image for ${item.title}`} fill sizes="(max-width: 760px) 88vw, 52vw" priority={index === defaultIndex} />
          <span className="accordion-panel-shade" />
          <span className="accordion-panel-index">{String(index + 1).padStart(2, '0')} <i /> {item.place}</span>
          <span className="accordion-panel-vertical">{item.title}</span>
          <span className="accordion-panel-content">
            <span className="accordion-panel-kicker">{item.scope}</span>
            <strong>{item.title}</strong>
            <span className="accordion-panel-bottom"><span>{item.place} · Sky Grow Enterprises</span><span className="accordion-panel-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span></span>
          </span>
        </button>
      </article>;
    })}
  </div>;
}
