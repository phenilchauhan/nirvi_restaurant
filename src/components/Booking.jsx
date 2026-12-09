import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Clock3, MapPin, MessageCircle, Minus, Phone, Plus, Users } from 'lucide-react';
import { money, restaurant, waLink, zones } from '../data';

const TIMES = ['12:00', '13:00', '19:00', '19:30', '20:00', '20:30', '21:00'];
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function Booking({ order, preorder }) {
  const days = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 8 }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      return { date: d, closed: d.getDay() === restaurant.closedDay };
    });
  }, []);

  const firstOpen = days.findIndex((d) => !d.closed);
  const [dayIdx, setDayIdx] = useState(firstOpen);
  const [time, setTime] = useState(TIMES[3]);
  const [zone, setZone] = useState(zones[0].id);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const day = days[dayIdx];
  const zoneName = zones.find((z) => z.id === zone)?.name;
  const orderTotal = order.reduce((s, x) => s + x.price * x.qty, 0);
  const orderCount = order.reduce((s, x) => s + x.qty, 0);

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 8) return;
    const lines = [
      'Table request for Nirvi',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Date: ${DAY[day.date.getDay()]} ${day.date.getDate()} ${MONTH[day.date.getMonth()]}`,
      `Time: ${time}`,
      `Guests: ${guests}`,
      `Seat: ${zoneName}`,
    ];
    if (preorder && orderCount > 0) {
      lines.push(`Pre-order: ${money(orderTotal)} for ${orderCount} item${orderCount > 1 ? 's' : ''}`);
    }
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <section className="booking section-pad" id="booking">
      <div className="booking-left">
        <span className="section-kicker">09 — YOUR TABLE IS WAITING</span>
        <h2>One screen.<br /><em>One good evening.</em></h2>
        <p>Pick a date, a time and a seat. We confirm on WhatsApp within the hour.</p>
        <div className="booking-facts">
          <div><MapPin size={16} /><span><b>Come find us</b><small>{restaurant.address}</small></span></div>
          <div><Clock3 size={16} /><span><b>Kitchen hours</b><small>Every day except Monday · {restaurant.hours.open} – {restaurant.hours.close}</small></span></div>
          <div><Phone size={16} /><span><b>Give us a call</b><small>{restaurant.phone}</small></span></div>
          <div>
            <MessageCircle size={16} />
            <span>
              <b>WhatsApp us</b>
              <small>
                <a className="wa-number" href={waLink('Hi Nirvi, I want to book a table.')} target="_blank" rel="noreferrer">
                  {restaurant.whatsappDisplay}
                </a>
              </small>
            </span>
          </div>
        </div>
      </div>

      <form className="booking-card" onSubmit={submit}>
        <div className="booking-photo">
          <img src="/img/room-long.jpg" alt="The Nirvi dining room" />
          <div className="booking-photo-veil" />
          <div className="booking-photo-copy">
            <span>Reservations</span>
            <h3>Book a table.</h3>
          </div>
          <div className="live-ticket">
            <div><span>Date</span><b>{DAY[day.date.getDay()]} {day.date.getDate()} {MONTH[day.date.getMonth()]}</b></div>
            <div><span>Time</span><b>{time}</b></div>
            <div><span>Guests</span><b>{guests}</b></div>
            <div><span>Seat</span><b>{zoneName}</b></div>
            {preorder && orderCount > 0 && (
              <div className="ticket-pre"><span>Pre-order</span><b>{money(orderTotal)} · {orderCount} item{orderCount > 1 ? 's' : ''}</b></div>
            )}
            <span className={sent ? 'ticket-stamp on' : 'ticket-stamp'}>{sent ? 'REQUESTED ✓' : 'NOT SENT YET'}</span>
          </div>
        </div>

        <div className="booking-form">
          <div className="booking-block">
            <h4>Choose a date</h4>
            <div className="chip-scroll">
              {days.map((d, i) => (
                <button type="button" key={i} disabled={d.closed} className={dayIdx === i ? 'date-chip on' : 'date-chip'} onClick={() => { setDayIdx(i); setSent(false); }}>
                  <span>{DAY[d.date.getDay()]}</span>
                  <b>{d.date.getDate()}</b>
                  <small>{d.closed ? 'Closed' : MONTH[d.date.getMonth()]}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="booking-block">
            <h4>Choose a time</h4>
            <div className="time-row">
              {TIMES.map((t) => (
                <button type="button" key={t} className={time === t ? 'time-chip on' : 'time-chip'} onClick={() => { setTime(t); setSent(false); }}>{t}</button>
              ))}
            </div>
          </div>

          <div className="booking-block">
            <h4>Where would you sit?</h4>
            <div className="zone-row">
              {zones.map((z) => (
                <button type="button" key={z.id} className={zone === z.id ? 'zone on' : 'zone'} onClick={() => { setZone(z.id); setSent(false); }}>
                  <img src={z.img} alt="" loading="lazy" />
                  <span>{z.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="booking-two">
            <div className="booking-block">
              <h4>Guests</h4>
              <div className="guest-stepper">
                <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="Fewer guests"><Minus size={15} /></button>
                <span><Users size={15} /> {guests}</span>
                <button type="button" onClick={() => setGuests((g) => Math.min(14, g + 1))} aria-label="More guests"><Plus size={15} /></button>
              </div>
            </div>
            <div className="booking-block">
              <h4>Your details</h4>
              <input value={name} onChange={(e) => { setName(e.target.value); setSent(false); }} placeholder="Your name" required />
              <input value={phone} onChange={(e) => { setPhone(e.target.value); setSent(false); }} placeholder="Phone number" inputMode="tel" required />
            </div>
          </div>

          <button className="button-primary wide" type="submit">
            {sent ? <>Request received <Check size={16} /></> : <>Request my table <ArrowUpRight size={16} /></>}
          </button>
          <p className="booking-note">
            {sent ? 'Thank you. We will call to confirm your table.' : 'No payment now. ' + (preorder && orderCount ? 'Your pre-order travels with this request.' : 'You can add a pre-order any time.')}
          </p>
        </div>

        <AnimatePresence>
          {sent && (
            <motion.div className="booking-done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="done-card" initial={{ scale: 0.9, y: 16 }} animate={{ scale: 1, y: 0 }}>
                <Check size={26} />
                <h4>Table requested</h4>
                <p>{DAY[day.date.getDay()]} {day.date.getDate()} {MONTH[day.date.getMonth()]} · {time} · {guests} guests · {zoneName}</p>
                <button type="button" className="ghost-btn" onClick={() => setSent(false)}>Edit my request</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </section>
  );
}
