import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Flame, Star, Play, MessageCircle } from 'lucide-react';
import { combos, cocktails, money, nights, offers, restaurant, strips, waLink } from '../data';

export function Kitchen({ onMenu, onReserve }) {
  return (
    <section className="kitchen" id="kitchen">
      <div className="kitchen-stage">
        <img className="kitchen-img" src="/img/kitchen-wok.jpg" alt="The Nirvi wok station" />
        <div className="kitchen-veil" />
        <div className="ember-layer" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => <span key={i} style={{ '--i': i }} />)}
        </div>
        <div className="kitchen-copy">
          <span className="section-kicker light">03 — THE KITCHEN</span>
          <h2>Clean flavours,<br />fierce fire,<br /><em>honest ingredients.</em></h2>
          <div className="kitchen-actions">
            <button className="button-primary" onClick={onMenu}>See the menu <ArrowUpRight size={16} /></button>
            <button className="ghost-btn" onClick={onReserve}><Play size={14} /> Book a kitchen table</button>
          </div>
        </div>
      </div>
      <div className="combo-row">
        {combos.map((c) => (
          <article className="combo-card" key={c.id}>
            <div className="combo-photo">
              <img src={c.img} alt={c.name} loading="lazy" />
              <span className="combo-tag">{c.tag}</span>
              <span className="combo-rate"><Star size={12} /> {c.rating}</span>
            </div>
            <div className="combo-body">
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <div className="combo-price">
                <strong>{money(c.price)}</strong>
                <s>{money(c.old)}</s>
                <span>Save {money(c.old - c.price)}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function DiningStrips() {
  const [open, setOpen] = useState(0);
  return (
    <section className="dining section-pad" id="dining">
      <div className="section-head">
        <div>
          <span className="section-kicker">04 — DINING AT NIRVI</span>
          <h2>Every corner<br /><em>has a job.</em></h2>
        </div>
        <p>Hover a strip on a laptop, tap it on a phone. The room opens where you look.</p>
      </div>
      <div className="strip-row">
        {strips.map((s, i) => (
          <button
            key={s.id}
            className={open === i ? 'strip on' : 'strip'}
            onMouseEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
            aria-label={s.name}
          >
            <img src={s.img} alt="" loading="lazy" />
            <span className="strip-veil" />
            <span className="strip-label">{s.name}</span>
            <span className="strip-open">
              <h3>{s.name}</h3>
              <small>View the room <ArrowRight size={13} /></small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function CocktailReel() {
  const section = useRef(null);
  const track = useRef(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    let x = 0;
    const m = { top: 0, span: 1, max: 0 };
    const measure = () => {
      const el = section.current;
      const tr = track.current;
      if (!el || !tr) return;
      m.top = el.getBoundingClientRect().top + window.scrollY;
      m.span = Math.max(1, el.offsetHeight - window.innerHeight);
      m.max = Math.max(0, tr.scrollWidth - window.innerWidth + 64);
    };
    const tick = () => {
      const prog = Math.min(1, Math.max(0, (window.scrollY - m.top) / m.span));
      const target = -prog * m.max;
      x += (target - x) * 0.1;
      if (Math.abs(target - x) < 0.4) x = target;
      if (track.current) {
        track.current.style.transform = `translate3d(${x}px,0,0)`;
        track.current.style.setProperty('--wobble', ((target - x) * 0.06).toFixed(2));
      }
      setP((prev) => (Math.abs(prev - prog) > 0.002 ? prog : prev));
      raf = requestAnimationFrame(tick);
    };
    measure();
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', measure);
    window.addEventListener('orientationchange', measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
      window.removeEventListener('orientationchange', measure);
    };
  }, []);

  const shown = Math.min(cocktails.length, Math.round(p * (cocktails.length - 1)) + 1);

  return (
    <section className="reel" id="bar" ref={section}>
      <div className="reel-stage">
        <div className="reel-head">
          <h2>
            <em>Wildly</em><br />Seriously<br />Deliciously
            <span className="reel-word">DELICIOUS.</span>
          </h2>
          <div className="reel-meta">
            <span className="section-kicker">05 — THE BAR</span>
            <p>Eight cocktails built around Indian pantry flavours. Scroll to walk the bar.</p>
          </div>
        </div>
        <div className="reel-viewport">
          <div className="reel-track" ref={track}>
            {cocktails.map((c, i) => (
              <article className="cocktail-card" key={c.id}>
                <span className="cocktail-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="cocktail-photo"><img src={c.img} alt={c.name} loading="lazy" /></div>
                <div className="cocktail-body">
                  <h3>{c.name}</h3>
                  <p>{c.note}</p>
                  <strong>{money(c.price)}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="reel-foot">
          <div className="reel-bar"><span style={{ transform: `scaleX(${Math.max(0.02, p)})` }} /></div>
          <span>{String(shown).padStart(2, '0')} / {String(cocktails.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  );
}

export function Offers() {
  const [i, setI] = useState(0);
  const o = offers[i];
  return (
    <section className="offers section-pad">
      <div className="section-head">
        <div>
          <span className="section-kicker">05 — OFFERS</span>
          <h2>Good reasons<br /><em>to come back.</em></h2>
        </div>
      </div>
      <div className="offer-card">
        <AnimatePresence mode="wait">
          <motion.div
            className="offer-inner"
            key={o.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
          >
            <div className="offer-copy">
              <span className="offer-kicker">{o.kicker}</span>
              <h3>{o.title}</h3>
              <p>{o.sub}</p>
              <span className="offer-save">{o.save}</span>
              <a
                className="button-primary"
                href={waLink(`Hi Nirvi, I want to reserve the "${o.title}" offer (${o.sub}).`)}
                target="_blank"
                rel="noreferrer"
              >
                Reserve this offer <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="offer-photo"><img src={o.img} alt={o.title} /></div>
          </motion.div>
        </AnimatePresence>
        <div className="offer-nav">
          <button onClick={() => setI((v) => (v - 1 + offers.length) % offers.length)} aria-label="Previous offer">‹</button>
          <div className="offer-dots">
            {offers.map((x, k) => <button key={x.id} className={k === i ? 'dot on' : 'dot'} onClick={() => setI(k)} aria-label={`Offer ${k + 1}`} />)}
          </div>
          <button onClick={() => setI((v) => (v + 1) % offers.length)} aria-label="Next offer">›</button>
        </div>
      </div>
    </section>
  );
}

export function FireSteam({ onReserve }) {
  const [split, setSplit] = useState(50);
  const [touched, setTouched] = useState(false);
  const frame = useRef(null);
  const dragging = useRef(false);

  useEffect(() => {
    if (touched) return;
    let raf = 0;
    let t0 = performance.now();
    const tick = (now) => {
      const s = 50 + Math.sin((now - t0) / 1400) * 16;
      setSplit(s);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [touched]);

  const move = (clientX) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return;
    setSplit(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <section className="firesteam section-pad">
      <div className="section-head">
        <div>
          <span className="section-kicker">07 — FIRE &amp; STEAM</span>
          <h2>Two stations.<br /><em>One frame.</em></h2>
        </div>
        <p>Drag the handle to wipe between the wok fire and the bamboo steamers.</p>
      </div>
      <div
        className="wipe"
        ref={frame}
        onPointerDown={(e) => { dragging.current = true; setTouched(true); move(e.clientX); e.currentTarget.setPointerCapture?.(e.pointerId); }}
        onPointerMove={(e) => dragging.current && move(e.clientX)}
        onPointerUp={() => { dragging.current = false; }}
        onPointerLeave={() => { dragging.current = false; }}
      >
        <img className="wipe-img" src="/img/steam-baskets.jpg" alt="Bamboo steamer station" />
        <div className="wipe-top" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <img src="/img/kitchen-wok.jpg" alt="Wok fire at the Nirvi kitchen" />
        </div>
        <span className="wipe-label left">02 Fire – wok hei at 400°</span>
        <span className="wipe-label right">03 Steam – bamboo, slow &amp; soft</span>
        <div className="wipe-handle" style={{ left: `${split}%` }}>
          <span>‹ ›</span>
        </div>
        <div className="wipe-marquee" aria-hidden="true">
          <span>Fire &amp; Steam · Wok Hei · Nirvi · Tandoor · Steam</span>
        </div>
        <button className="button-primary wipe-cta" onPointerDown={(e) => e.stopPropagation()} onClick={onReserve}>
          Book a reservation <ArrowUpRight size={16} />
        </button>
      </div>
      <div className="wipe-seat"><Flame size={15} /> Pick your seat on the Sunset deck <ArrowRight size={14} /></div>
    </section>
  );
}

export function BarNights() {
  const [active, setActive] = useState(null);
  const list = [...nights, ...nights];
  return (
    <section className="nights" id="nights">
      <div className="nights-head">
        <span className="section-kicker light">08 — AT THE BAR THIS WEEK</span>
        <h2>Every night<br /><em>has a mood.</em></h2>
      </div>
      <div className={active !== null ? 'nights-track paused' : 'nights-track'}>
        {list.map((n, i) => (
          <button
            key={`${n.id}-${i}`}
            className={active === n.id ? 'night-card on' : 'night-card'}
            onClick={() => setActive(active === n.id ? null : n.id)}
            aria-label={n.name}
          >
            <div className="night-photo">
              <img src={n.img} alt="" loading="lazy" />
              <span className="night-day">{n.day}</span>
            </div>
            <div className="night-title">
              <b>{n.name}</b>
              <span><ArrowUpRight size={14} /></span>
            </div>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          className={active !== null ? 'night-detail open' : 'night-detail'}
          key={active ?? 'none'}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
        >
          {active === null ? (
            <p>Pick a night to see what happens.</p>
          ) : (
            (() => {
              const n = nights.find((x) => x.id === active);
              return (
                <>
                  <div><span>When</span><b>{n.when}</b></div>
                  <p>{n.desc}</p>
                  <div className="night-actions">
                    <a
                      className="ghost-btn"
                      href={waLink(`Hi Nirvi, I want to join ${n.name} (${n.when}).`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Join this night <ArrowUpRight size={15} />
                    </a>
                    <a
                      className="night-wa"
                      href={waLink(`Hi Nirvi, I want to join ${n.name} (${n.when}).`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={14} /> WhatsApp {restaurant.whatsappDisplay}
                    </a>
                  </div>
                </>
              );
            })()
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
