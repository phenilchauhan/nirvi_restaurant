import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Clock3, X } from 'lucide-react';
import { money, restaurant, signatureDishes } from '../data';

const COUNT = signatureDishes.length;
const STEP = 360 / COUNT;
const RADIUS = 32; // distance of each plate from the table centre, in %
const mod = (n, m) => ((n % m) + m) % m;

export default function HeroTable({ onReserve }) {
  const [active, setActive] = useState(0);
  const [detail, setDetail] = useState(false);
  const [openNow, setOpenNow] = useState(true);
  const ring = useRef(null);
  const rot = useRef({ cur: 0, target: 0 });
  const drag = useRef({ on: false, x: 0, moved: 0 });
  const activeRef = useRef(0);

  useEffect(() => {
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    const closed = now.getDay() === restaurant.closedDay;
    setOpenNow(!closed && h >= 11 && h < 23.5);
  }, []);

  // One loop turns the table, keeps the plates upright and follows the front plate.
  useEffect(() => {
    let raf;
    let last = performance.now();
    const tick = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const s = rot.current;
      const diff = s.target - s.cur;
      s.cur += diff * Math.min(1, dt * 6.5);
      if (Math.abs(s.target - s.cur) < 0.02) s.cur = s.target;
      if (ring.current) ring.current.style.setProperty('--rot', `${s.cur.toFixed(2)}deg`);
      const idx = mod(Math.round(-s.cur / STEP), COUNT);
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
        setDetail(false);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const goTo = (i) => {
    const next = mod(i, COUNT);
    // pick the nearest turn of the same plate, so the table never spins the long way
    let base = -next * STEP;
    while (base - rot.current.target > 180) base -= 360;
    while (base - rot.current.target < -180) base += 360;
    rot.current.target = base;
  };

  // Drag works on the whole panel. The pointer is followed on the window, so a
  // plain tap still reaches the dish button underneath and selects that dish.
  useEffect(() => {
    const move = (e) => {
      const d = drag.current;
      if (!d.on) return;
      const dx = e.clientX - d.x;
      d.x = e.clientX;
      d.moved += Math.abs(dx);
      rot.current.cur += dx * 0.28;
      rot.current.target = rot.current.cur;
    };
    const up = () => {
      const d = drag.current;
      if (!d.on) return;
      d.on = false;
      if (d.moved < 6) return;
      const idx = mod(Math.round(-rot.current.cur / STEP), COUNT);
      let base = -idx * STEP;
      while (base - rot.current.cur > 180) base -= 360;
      while (base - rot.current.cur < -180) base += 360;
      rot.current.target = base;
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, []);

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button > 0) return;
    drag.current = { on: true, x: e.clientX, moved: 0 };
  };
  const pick = (i) => {
    if (drag.current.moved > 6) return;
    goTo(i);
  };

  const dish = signatureDishes[active];

  return (
    <section className="hero" id="home">
      <div className="hero-glow" />
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <span /> {restaurant.tagline.toUpperCase()}
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.8 }}>
          Turn the table.<br /><em>Find your dish.</em>
        </motion.h1>
        <AnimatePresence mode="wait">
          <motion.div
            className="hero-dish-copy"
            key={dish.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <span className="dish-index">{String(active + 1).padStart(2, '0')} / {String(COUNT).padStart(2, '0')} · {dish.tag.toUpperCase()}</span>
            <h2>{dish.name}</h2>
            <p>{dish.desc}</p>
            <div className="hero-dish-row">
              <strong>{money(dish.price)}</strong>
              <button className="button-primary" onClick={() => setDetail(true)}>
                View the dish <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="hero-ctas">
          <button className="text-link" onClick={onReserve}>Book a table <ArrowUpRight size={15} /></button>
          <a className="text-link dim" href="#menu">Read the menu <ChevronDown size={15} /></a>
        </div>
      </div>

      <div
        className="hero-stage"
        onPointerDown={onPointerDown}
        role="group"
        aria-label="Rotating table of Nirvi signature dishes. Drag or use the arrows to turn it."
      >
        <div className="table-scene">
          <div className="table-tilt">
            <div className="table-linen">
              <div className="table-ring" ref={ring}>
                {signatureDishes.map((d, i) => {
                  const a = (i * STEP * Math.PI) / 180;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      className={i === active ? 'plate-slot on' : 'plate-slot'}
                      style={{ left: `${50 + Math.sin(a) * RADIUS}%`, top: `${50 + Math.cos(a) * RADIUS}%` }}
                      onClick={() => pick(i)}
                      aria-label={`Turn the table to ${d.name}`}
                      aria-pressed={i === active}
                    >
                      <span className="plate-halo" aria-hidden="true" />
                      <span className="plate">
                        <img src={d.img} alt="" loading={i > 2 ? 'lazy' : 'eager'} draggable="false" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="table-pick" aria-hidden="true">
            <small>SELECTED</small>
            <strong>{dish.name}</strong>
            <span>{money(dish.price)}</span>
          </div>
        </div>

        <div className="hero-grid-controls">
          <button onClick={() => goTo(active - 1)} aria-label="Previous dish" className="round-btn">‹</button>
          <span>Drag the table</span>
          <button onClick={() => goTo(active + 1)} aria-label="Next dish" className="round-btn">›</button>
        </div>
        <div className={openNow ? 'status-pill' : 'status-pill closed'}>
          <Clock3 size={13} /> {openNow ? `Open now · until ${restaurant.hours.close}` : 'Closed now · opens 11:00'}
        </div>
      </div>

      <AnimatePresence>
        {detail && (
          <motion.div className="dish-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDetail(false)}>
            <motion.div
              className="dish-modal-card"
              initial={{ scale: 0.94, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 10, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setDetail(false)} aria-label="Close"><X size={18} /></button>
              <div className="modal-photo">
                <img src={dish.img} alt={dish.name} />
              </div>
              <div className="modal-body">
                <span className="dish-index">{dish.tag}</span>
                <h3>{dish.name}</h3>
                <p>{dish.desc}</p>
                <div className="ingredients">
                  {dish.ingredients.map((ing, i) => (
                    <motion.span
                      key={ing}
                      initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
                      animate={{ opacity: 1, scale: 1, x: Math.cos((i / dish.ingredients.length) * Math.PI * 2) * 8, y: Math.sin((i / dish.ingredients.length) * Math.PI * 2) * 8 }}
                      transition={{ delay: 0.12 + i * 0.07, type: 'spring', stiffness: 200, damping: 14 }}
                    >
                      {ing}
                    </motion.span>
                  ))}
                </div>
                <div className="modal-foot">
                  <strong>{money(dish.price)}</strong>
                  <button className="button-primary" onClick={onReserve}>Book a table <ArrowUpRight size={16} /></button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
