import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import HeroTable from './components/HeroTable.jsx';
import SetYourTable from './components/SetYourTable.jsx';
import MenuBook from './components/MenuBook.jsx';
import Booking from './components/Booking.jsx';
import { BarNights, CocktailReel, DiningStrips, FireSteam, Kitchen, Offers } from './components/Sections.jsx';
import { restaurant } from './data';

const NAV = [
  ['The table', '#table'],
  ['Menu', '#menu'],
  ['Kitchen', '#kitchen'],
  ['Dining', '#dining'],
  ['Bar', '#bar'],
  ['Nights', '#nights'],
];

function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const jump = (id) => {
    setOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <header className={solid ? 'header solid' : 'header'}>
      <a className="brand" href="#home">
        <span className="brand-mark">N</span>
        <span className="brand-text">NIRVI<small>KITCHEN &amp; BAR</small></span>
      </a>
      <nav className={open ? 'nav open' : 'nav'}>
        {NAV.map(([label, id]) => (
          <button key={id} onClick={() => jump(id)}>{label}</button>
        ))}
        <button className="nav-book" onClick={() => jump('#booking')}>Book a table <ArrowUpRight size={14} /></button>
      </nav>
      <button className="mobile-toggle" onClick={() => setOpen((v) => !v)} aria-label="Menu">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}

function Story() {
  return (
    <section className="story section-pad" id="story">
      <div className="section-head">
        <div>
          <span className="section-kicker">01 — THE NIRVI STORY</span>
          <h2>Food is our love language.<br /><em>Let us speak.</em></h2>
        </div>
        <p>Every plate starts with one belief: the best meals bring people closer. We take familiar favourites, add a little curiosity, and serve them warm.</p>
      </div>
      <div className="story-grid">
        <div className="story-img tall"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80" alt="The Nirvi dining room" /><span>01 / A room to gather</span></div>
        <div className="story-img"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80" alt="Fresh ingredients" /><span>02 / Crafted with care</span></div>
        <div className="story-quote">“The secret ingredient is<br />always <em>care.</em>”<small>— THE NIRVI KITCHEN</small></div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i}>FRESH INGREDIENTS <b>✳</b> BOLD FLAVOURS <b>✳</b> GOOD COMPANY <b>✳</b> MADE WITH SOUL <b>✳</b></span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [order, setOrder] = useState([]);
  const [preorder, setPreorder] = useState(false);

  const sendOrder = () => {
    setPreorder(true);
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="site">
      <div className="announcement"><span>✳</span> Open today until {restaurant.hours.close} · {restaurant.address} <span>✳</span></div>
      <Header />
      <main>
        <HeroTable onReserve={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })} />
        <Ticker />
        <Story />
        <SetYourTable order={order} setOrder={setOrder} onSend={sendOrder} />
        <Kitchen onMenu={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })} onReserve={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })} />
        <DiningStrips />
        <CocktailReel />
        <Offers />
        <MenuBook />
        <FireSteam onReserve={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })} />
        <BarNights />
        <Booking order={order} preorder={preorder} />
      </main>
      <footer className="footer">
        <div className="footer-top">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">N</span><span className="brand-text">NIRVI<small>KITCHEN &amp; BAR</small></span></a>
          <p>Good food. Good people.<br />A little more joy, every day.</p>
          <a className="back-top" href="#home">BACK TO TOP ↑</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 NIRVI KITCHEN &amp; BAR</span>
          <span>CHENNAI · INDIA</span>
          <a href="#booking">RESERVE A TABLE</a>
          <a
            className="made-by"
            href="https://prsmcdigitaltechnologies.freedev.app"
            target="_blank"
            rel="noreferrer"
          >
            MADE BY PRSMC DIGITAL TECHNOLOGIES ↗
          </a>
        </div>
      </footer>
    </div>
  );
}
