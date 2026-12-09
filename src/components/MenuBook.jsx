import React, { useEffect, useMemo, useRef, useState } from 'react';
import { chapters, money } from '../data';

const CLAMP = (v, a, b) => Math.min(b, Math.max(a, v));
const SPREADS = [{ cover: true }, ...chapters];
const LEAVES = SPREADS.length;

function RightPage({ spread }) {
  if (spread.cover) {
    return (
      <div className="page page-cover">
        <div className="cover-frame">
          <span className="cover-est">EST. 2024 · CHENNAI</span>
          <h3>NIRVI</h3>
          <p>Modern Indian kitchen &amp; bar</p>
          <span className="cover-open">Scroll to open the book</span>
        </div>
      </div>
    );
  }
  return (
    <div className="page page-list">
      <img className="page-mini" src={spread.img} alt="" />
      <div className="page-head">
        <span className="page-kicker">Chapter</span>
        <h4>{spread.name}</h4>
        <span className="page-hindi">{spread.hindi}</span>
      </div>
      <ul>
        {spread.items.map((item) => (
          <li key={item.name}>
            <span className={`veg-mark ${item.veg ? 'veg' : 'nonveg'}`} />
            <div>
              <b>{item.name}</b>
              <small>{item.hindi}</small>
            </div>
            <span className="leader" />
            <strong>{money(item.price)}</strong>
          </li>
        ))}
      </ul>
      <span className="page-number">{spread.id.toUpperCase()}</span>
    </div>
  );
}

function LeftPage({ spread }) {
  if (!spread) return <div className="page page-end">Thank you</div>;
  if (spread.cover) {
    return (
      <div className="page page-photo">
        <img src={chapters[0].img} alt="" />
        <div className="photo-veil" />
        <div className="photo-copy">
          <span>Welcome to the table</span>
          <h3>Small plates,<br />big evenings.</h3>
        </div>
      </div>
    );
  }
  return (
    <div className="page page-photo">
      <img src={spread.img} alt={spread.name} />
      <div className="photo-veil" />
      <div className="photo-copy">
        <span>Chapter · {spread.hindi}</span>
        <h3>{spread.name}</h3>
      </div>
    </div>
  );
}

export default function MenuBook() {
  const section = useRef(null);
  const metrics = useRef({ top: 0, span: 1 });
  const [p, setP] = useState(0);

  const measure = () => {
    const el = section.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    metrics.current = { top, span: Math.max(1, el.offsetHeight - window.innerHeight) };
  };

  useEffect(() => {
    measure();
    let cur = 0;
    let raf = 0;
    const tick = () => {
      const { top, span } = metrics.current;
      const prog = CLAMP((window.scrollY - top) / span, 0, 1);
      const target = prog * (LEAVES - 1);
      cur += (target - cur) * 0.12;
      if (Math.abs(target - cur) < 0.0008) cur = target;
      setP((prev) => (Math.abs(prev - cur) > 0.0009 ? cur : prev));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', measure);
    window.addEventListener('orientationchange', measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
      window.removeEventListener('orientationchange', measure);
    };
  }, []);

  const jump = (i) => {
    const { top, span } = metrics.current;
    window.scrollTo({ top: top + (i / (LEAVES - 1)) * span + 2, behavior: 'smooth' });
  };

  const chips = useMemo(() => ['Cover', ...chapters.map((c) => c.name)], []);
  const activeChip = CLAMP(Math.round(p), 0, LEAVES - 1);

  return (
    <section className="book-section" id="menu" ref={section} style={{ height: `${Math.round((LEAVES * 0.9 + 1) * 100)}vh` }}>
      <div className="book-stage">
        <div className="book-heading">
          <div>
            <span className="section-kicker">06 — THE MENU</span>
            <h2>Open<br /><em>the book.</em></h2>
          </div>
          <p>Scroll and the pages turn. Prices in INR, taxes extra. Ask for the allergen card.</p>
        </div>

        <div className="book-perspective">
          <div className="book">
            <div className="book-endpaper" />
            <div className="book-spine" />
            {SPREADS.map((spread, i) => {
              const t = CLAMP(p - i, 0, 1);
              const next = SPREADS[i + 1];
              const flat = t <= 0.001 || t >= 0.999;
              const lift = Math.sin(Math.PI * t) * 26;
              const zIndex = flat ? (t > 0.5 ? 30 + i : LEAVES - i) : 60;
              const style = flat
                ? { transform: `translateZ(${t > 0.5 ? 1 : 0}px) rotateY(${t > 0.5 ? -180 : 0}deg)`, zIndex }
                : {
                    transform: `translateZ(${lift}px) translateY(${-lift * 0.25}px) rotateY(${-180 * t}deg) skewY(${Math.sin(Math.PI * t) * 1.2}deg)`,
                    zIndex,
                  };
              return (
                <div className="leaf" key={i} style={style}>
                  <div className="face front">
                    <RightPage spread={spread} />
                    <span className="turn-shade" style={{ opacity: flat ? 0 : Math.sin(Math.PI * t) * 0.55 }} />
                  </div>
                  <div className="face back">
                    <LeftPage spread={next} />
                    <span className="turn-shade" style={{ opacity: flat ? 0 : Math.sin(Math.PI * t) * 0.55 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="chapter-chips">
          {chips.map((c, i) => (
            <button key={c} className={activeChip === i ? 'chip on' : 'chip'} onClick={() => jump(i)}>
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
