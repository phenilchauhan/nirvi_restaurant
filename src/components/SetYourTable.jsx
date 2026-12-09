import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import { money, orderDishes, orderTabs } from '../data';

const SPOTS = 8;

export default function SetYourTable({ order, setOrder, onSend }) {
  const [tab, setTab] = useState(orderTabs[0]);
  const list = useMemo(() => orderDishes.filter((d) => d.tab === tab), [tab]);
  const total = order.reduce((s, x) => s + x.price * x.qty, 0);
  const count = order.reduce((s, x) => s + x.qty, 0);

  const add = (dish) =>
    setOrder((old) => {
      const found = old.find((x) => x.id === dish.id);
      return found ? old.map((x) => (x.id === dish.id ? { ...x, qty: x.qty + 1 } : x)) : [...old, { ...dish, qty: 1 }];
    });
  const bump = (id, delta) =>
    setOrder((old) => old.map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x)).filter((x) => x.qty > 0));

  return (
    <section className="own-table section-pad" id="table">
      <div className="section-head">
        <div>
          <span className="section-kicker">02 — SET YOUR OWN TABLE</span>
          <h2>Build the table.<br /><em>We cook the rest.</em></h2>
        </div>
        <p>Pick your plates now and they arrive as a pre-order with your booking. Nothing is charged today.</p>
      </div>

      <div className="own-grid">
        <div className="own-visual">
          <div className="table-cloth">
            <div className={count === 0 ? 'table-center empty' : 'table-center'}>
              <span>Your table</span>
              <strong>{count === 0 ? 'No plates yet' : `${count} plate${count > 1 ? 's' : ''}`}</strong>
              {count === 0 && <small>Tap + to set the table</small>}
            </div>
            {count === 0 &&
              Array.from({ length: SPOTS }, (_, i) => {
                const a = (i * (360 / SPOTS) * Math.PI) / 180;
                return (
                  <span
                    className="empty-spot"
                    key={i}
                    aria-hidden="true"
                    style={{ left: `${50 + Math.cos(a) * 34}%`, top: `${50 + Math.sin(a) * 34}%` }}
                  />
                );
              })}
            <AnimatePresence>
              {order.map((item, i) => {
                const a = (i % SPOTS) * (360 / SPOTS) - 90; // first plate at the top
                return (
                  <motion.div
                    className="table-plate"
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.5, y: -60, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                    style={{ left: `${50 + Math.cos((a * Math.PI) / 180) * 34}%`, top: `${50 + Math.sin((a * Math.PI) / 180) * 34}%` }}
                  >
                    <img src={item.img} alt={item.name} loading="lazy" />
                    {item.qty > 1 && <span className="qty-badge">×{item.qty}</span>}
                    <button className="plate-remove" onClick={() => bump(item.id, -item.qty)} aria-label={`Remove ${item.name}`}>
                      <X size={11} />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
          <div className="table-hint">Tap <Plus size={12} /> to add a plate. Tap a plate to remove it.</div>
        </div>

        <div className="own-picker">
          <div className="tab-row">
            {orderTabs.map((t) => (
              <button key={t} className={tab === t ? 'tab on' : 'tab'} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
          <div className="pick-list">
            {list.map((dish) => (
              <div className="pick-row" key={dish.id}>
                <img src={dish.img} alt="" loading="lazy" />
                <div>
                  <b>{dish.name}</b>
                  <span>{money(dish.price)}</span>
                </div>
                <button className="pick-add" onClick={() => add(dish)} aria-label={`Add ${dish.name}`}>
                  <Plus size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={count ? 'ticket open' : 'ticket'}>
        <div className="ticket-head">
          <span>YOUR TABLE</span>
          <span>{count} item{count === 1 ? '' : 's'}</span>
        </div>
        <div className="ticket-lines">
          {order.length === 0 && <p className="ticket-empty">No plates yet. Start with something small.</p>}
          {order.map((item) => (
            <div className="ticket-line" key={item.id}>
              <span>{item.name}</span>
              <div className="ticket-qty">
                <button onClick={() => bump(item.id, -1)} aria-label="Less">−</button>
                <b>{item.qty}</b>
                <button onClick={() => bump(item.id, 1)} aria-label="More">+</button>
              </div>
              <strong>{money(item.price * item.qty)}</strong>
            </div>
          ))}
        </div>
        <div className="ticket-total"><span>Total</span><b>{money(total)}</b></div>
        <button className="button-primary wide" disabled={!count} onClick={onSend}>
          Order with my booking <ArrowUpRight size={16} />
        </button>
      </div>
    </section>
  );
}
