'use client';

import { useEffect, useState } from 'react';
import type { Lang } from './data/copy';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Menu from './components/Menu';
import HoursLocation from './components/HoursLocation';
import WhatsAppCard from './components/WhatsAppCard';
import Instagram from './components/Instagram';
import Contact from './components/Contact';
import CafeFooter from './components/CafeFooter';
import FAB from './components/FAB';

/*
 * Not everything in this café is on the menu.
 */
export default function AshleysApp() {
  const [lang, setLang] = useState<Lang>('en');

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const word = [0x61, 0x73, 0x68, 0x6c, 0x65, 0x79].map((c) => String.fromCharCode(c)).join('');
    const ideal = 0x5d;
    const gold = 'font-size: 18px; font-weight: bold; color: #c8a05c;';
    const plain = 'font-size: 13px;';
    const w = window as unknown as Record<string, unknown>;
    let typed = '';
    let stage = 0;

    const say = (title: string, body: string) => console.log(`%c${title}%c\n${body}`, gold, plain);

    const brew = (temp?: unknown) => {
      if (stage < 1) return 'The machine is still cold.';
      if (typeof temp !== 'number') return 'brew() needs a temperature, in °C.';
      if (temp < ideal) return `${temp}°C… too cold. Sour shot.`;
      if (temp > ideal) return `${temp}°C… too hot. Bitter shot.`;
      stage = 2;
      say('☕ Perfect extraction.', 'One last thing: who is this cup for? Call serve() with their name.');
      return 'Order up!';
    };

    const serve = (name?: unknown) => {
      if (stage < 2) return 'Nothing to serve yet.';
      if (typeof name !== 'string' || name.trim().toLowerCase() !== word) {
        return 'That name is not on the cup.';
      }
      stage = 3;
      say(
        '🏆 You found it, Ashley!',
        "You read the clues, dug through git history, decoded a message and talked to the code directly.\n" +
          "That is exactly what software engineers do every day.\n\n" +
          "This café is named after you. Stay curious, break things, fix them, and keep building."
      );
      setToast('🏆 This one is for you, Ashley.');
      rain();
      return '☕';
    };

    const rain = () => {
      const style = document.createElement('style');
      style.textContent = '@keyframes ashley-fall { to { transform: translateY(110vh) rotate(540deg); } }';
      document.head.appendChild(style);
      for (let i = 0; i < 40; i++) {
        const b = document.createElement('span');
        b.textContent = '☕';
        b.setAttribute('aria-hidden', 'true');
        Object.assign(b.style, {
          position: 'fixed', top: '-40px', left: `${Math.random() * 100}vw`, zIndex: '1001',
          fontSize: `${16 + Math.random() * 18}px`, pointerEvents: 'none',
          animation: `ashley-fall ${3 + Math.random() * 3}s linear ${Math.random() * 2}s forwards`,
        });
        document.body.appendChild(b);
        setTimeout(() => b.remove(), 9000);
      }
      setTimeout(() => style.remove(), 9500);
    };

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.key.length !== 1 || stage > 0) return;
      typed = (typed + e.key.toLowerCase()).slice(-word.length);
      if (typed !== word) return;
      stage = 1;
      w.brew = brew;
      w.serve = serve;
      setToast('♨️ Something is brewing in the console…');
      say(
        '♨️ The espresso machine is warming up.',
        'Pull a perfect shot: call brew() with the right temperature, in °C.\nThe machine will tell you if you miss.'
      );
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      delete w.brew;
      delete w.serve;
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <div className="cafe-wrap">
      <Nav lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Intro lang={lang} />
      <Menu lang={lang} />
      <HoursLocation lang={lang} />
      <WhatsAppCard lang={lang} />
      <Instagram lang={lang} />
      <Contact lang={lang} />
      <CafeFooter lang={lang} />
      {toast && (
        <div
          role="status"
          style={{
            position: 'fixed', left: '50%', bottom: 32, transform: 'translateX(-50%)',
            zIndex: 1000, padding: '14px 22px', borderRadius: 999,
            background: '#2b1d14', color: '#f6efe4', fontSize: 15,
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
          }}
        >
          {toast}
        </div>
      )}
      <FAB />
    </div>
  );
}
