"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "./Icon";
import Countdown from "./Countdown";
import CalendarButton from "./CalendarButton";
import RsvpForm from "./RsvpForm";
import Stardust from "./Stardust";
import { ArchPhoto, Crest, Divider, Flourish, Pearl, TwinHearts } from "./Ornaments";
import { coupleNames, mapsEmbed, mapsLink, wedding } from "@/lib/wedding";

type Phase = "closed" | "opening" | "gone" | "removed";

const d = (s: string) => ({ ["--d" as string]: s });

export default function Invitation({ guest = "" }: { guest?: string }) {
  const [phase, setPhase] = useState<Phase>("closed");
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  const playMusic = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.5;
    el.play().then(() => setPlaying(true), () => setPlaying(false));
  }, []);

  function toggleMusic() {
    const el = audio.current;
    if (!el) return;
    if (el.paused) playMusic();
    else { el.pause(); setPlaying(false); }
  }

  function openInvite() {
    if (phase !== "closed") return;
    playMusic(); // the tap is the user gesture browsers require before audio can play
    setPhase("opening");
    setTimeout(() => setPhase("gone"), 1200);
    setTimeout(() => setPhase("removed"), 2200);
  }

  // Lock scrolling behind the welcome screen; #open skips it (handy while editing)
  useEffect(() => {
    if (location.hash === "#open") { setPhase("removed"); return; }
    document.body.classList.add("locked");
    return () => document.body.classList.remove("locked");
  }, []);

  const introDone = phase === "gone" || phase === "removed";

  useEffect(() => {
    if (introDone) document.body.classList.remove("locked");
  }, [introDone]);

  useEffect(() => {
    if (!introDone) return;
    const els = document.querySelectorAll(".rise");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [introDone]);

  const welcomeClass = [phase !== "closed" && "opening", introDone && "gone"].filter(Boolean).join(" ");
  const dc = wedding.dressCode;

  return (
    <>
      <Stardust />

      {/* ============ WELCOME SCREEN: underwater palace video ============ */}
      {phase !== "removed" && (
        <div id="welcome" className={welcomeClass} role="dialog" aria-label="Open your invitation">
          <video className="welcome-video" src="/assets/ocean-intro.mp4" poster="/assets/ocean-intro-poster.jpg"
            autoPlay muted loop playsInline preload="auto" disablePictureInPicture aria-hidden="true" />
          <div className="welcome-frame" aria-hidden="true"><i /><i /><i /><i /></div>

          <div className="welcome-top">
            <Flourish className="w-flourish w-in" />
            <p className="welcome-names">
              <span className="w-in" style={d("0.4s")}>{wedding.partner1}</span>
              <span className="welcome-amp w-in" style={d("0.9s")}>
                <i aria-hidden="true" /><b>&amp;</b><i aria-hidden="true" />
              </span>
              <span className="w-in" style={d("1.3s")}>{wedding.partner2}</span>
            </p>
            <span className="welcome-hearts w-in" style={d("1.7s")}><TwinHearts size={46} /></span>
          </div>

          <div className="welcome-bottom">
            {guest && (
              <p className="welcome-guest w-in" style={d("1.9s")}>
                <span>Especially for</span>{guest}
              </p>
            )}
            {!guest && <Flourish className="w-flourish w-in" />}
            <p className="welcome-accept w-in" style={d("2.1s")}>accept our invitation</p>
            <Flourish className="w-flourish w-in" />
            <div className="open-row w-in" style={d("2.4s")}>
              <svg className="open-scroll" viewBox="0 0 60 40" aria-hidden="true">
                <path d="M58 20H34C26 20 22 10 14 10C7 10 6 19 12 19C16 19 16 14 13 14M34 20C26 20 22 30 14 30C7 30 6 21 12 21" />
              </svg>
              <button type="button" className="open-pearl" onClick={openInvite}
                aria-label={`Open the invitation from ${coupleNames}`}>
                <span className="open-halo" aria-hidden="true" />
                Open
              </button>
              <svg className="open-scroll flip" viewBox="0 0 60 40" aria-hidden="true">
                <path d="M58 20H34C26 20 22 10 14 10C7 10 6 19 12 19C16 19 16 14 13 14M34 20C26 20 22 30 14 30C7 30 6 21 12 21" />
              </svg>
            </div>
          </div>
        </div>
      )}

      <main id="main">
        {/* ============ HERO ============ */}
        <header id="hero" className="hero">
          {/* Animated sky: drifting nebula, swaying light rays, floating glowing jellyfish and sparkles */}
          <div className="hero-sky" aria-hidden="true">
            <div className="hero-nebula" />
            <div className="hero-rays" />
            {[0, 1, 2, 3, 4].map((i) => <span key={`j${i}`} className={`jelly j${i}`}><i /></span>)}
            {Array.from({ length: 14 }, (_, i) => <b key={`s${i}`} className="spark" style={{ ["--i" as string]: i, left: `${(i * 37) % 100}%`, top: `${(i * 53 + 7) % 90}%` }} />)}
            <div className="hero-fade" />
          </div>
          <Flourish className="hero-flourish" />
          <p className="kicker">Together with their families</p>
          <ArchPhoto src="/assets/henna-hands.webp" alt="The bride's hennaed hand holding the groom's hand" className="hero-arch" />
          <h1 className="hero-names">
            <span>{wedding.partner1}</span>
            <span className="hero-and" aria-hidden="true">&amp;</span>
            <span className="sr">and</span>
            <span>{wedding.partner2}</span>
          </h1>
          <p className="hero-line">invite you to celebrate their wedding beneath a sky full of stars</p>
          <Divider />

          <div className="date-strip" aria-label={`${wedding.weekday}, ${wedding.dateLong}, ${wedding.timeRange}`}>
            <span className="ds-month">{wedding.dateParts[1]}</span>
            <div className="ds-row">
              <span className="ds-side">{wedding.weekday}</span>
              <strong className="ds-day">{wedding.dateParts[0]}</strong>
              <span className="ds-side">{wedding.timeLabel}</span>
            </div>
            <span className="ds-year">{wedding.dateParts[2]}</span>
          </div>
          <p className="hero-where"><Icon name="pin" size={15} stroke={1.6} /> {wedding.venue.name}, {wedding.venue.area}</p>

          <a href="#card" className="hero-more">
            Scroll down <Icon name="chevron" size={16} stroke={1.6} />
          </a>
        </header>

        {/* ============ INVITATION CARD ============ */}
        <section id="card" className="invite-card rise" aria-label="Invitation">
          {guest && <p className="ic-guest">{guest}</p>}
          {wedding.blessing && <p className="ic-blessing" lang="ar" dir="rtl">{wedding.blessing}</p>}
          <p className="ic-text">In the Name of Allah, the Most Beneficent, the Most Merciful</p>
          <p className="ic-text">
            May the Almighty grant this couple all the success in their marriage and bestow upon them good health,
            wealth, Imaan and guidance to follow the straight path as shown
          </p>
          <p className="ic-text">- Aameen -</p>
          {wedding.families.map((f, i) => (
            <div key={f.name} className="ic-family">
              {i > 0 && <span className="ic-amp" aria-hidden="true">&amp;</span>}
              <p className="ic-names">{f.name}</p>
              <span className="ic-small">{f.role}</span>
              <p className="ic-parents">
                <span className="ic-rel">{f.relation}</span><br />{f.parents[0]}
                {f.parents[1] && <><br />&amp; {f.parents[1]}</>}
              </p>
            </div>
          ))}
          <Divider />
          <p className="ic-when">{wedding.weekday} · {wedding.dateLong}<br />{wedding.timeRange}</p>
          <p className="ic-where"><strong>{wedding.venue.name}, {wedding.venue.area}</strong><br />{wedding.venue.address}</p>
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section id="countdown" className="panel bg-blue rise" aria-labelledby="h-count">
          <Crest />
          <p className="kicker">Counting the stars</p>
          <h2 id="h-count" className="section-title silver-text">Until Forever Begins</h2>
          <Countdown to={wedding.start} />
          <p className="panel-sub">{wedding.dateShort.replace(/ /g, "")} · {wedding.timeLabel}</p>
        </section>

        {/* ============ PROGRAMME ============ */}
        <section id="events" className="panel bg-aurora rise" aria-labelledby="h-prog">
          <Crest />
          <p className="kicker">{wedding.weekday}, {wedding.dateLong}</p>
          <h2 id="h-prog" className="section-title silver-text">The Evening</h2>
          <ol className="timeline">
            {wedding.events.map((ev) => (
              <li key={ev.title}>
                <span className="tl-mark"><Icon name={ev.icon as IconName} size={17} stroke={1.6} /></span>
                <span className="tl-text">
                  {ev.time && <span className="tl-time">{ev.time}</span>}
                  <strong>{ev.title}</strong>
                  <span className="tl-note">{ev.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* ============ DRESS CODE ============ */}
        {dc.colors.length > 0 && (
          <section id="dress" className="panel bg-glow rise" aria-labelledby="h-dress">
            <Crest />
            <p className="kicker">Theme &amp; dress code</p>
            <h2 id="h-dress" className="section-title silver-text">{dc.title}</h2>
            {dc.note && <p className="panel-text">{dc.note}</p>}
            <ul className="swatches">
              {dc.colors.map((c) => (
                <li key={c.name}>
                  <span className="swatch" style={{ background: c.hex }} />
                  <span>{c.name}</span>
                </li>
              ))}
            </ul>
            {dc.couple.length > 0 && (
              <ul className="couple-wear">
                {dc.couple.map((c) => (
                  <li key={c.role}>
                    <span className="swatch" style={{ background: `linear-gradient(135deg, ${c.colors.join(", ")})` }} />
                    <span><strong>{c.role}</strong>{c.outfit}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* ============ VENUE ============ */}
        <section id="venue" className="panel bg-night rise" aria-labelledby="h-venue">
          <Crest />
          <p className="kicker">The venue</p>
          <h2 id="h-venue" className="section-title silver-text">{wedding.venue.name}</h2>
          <p className="panel-sub">{wedding.venue.area}</p>
          <p className="panel-text">{wedding.venue.address}</p>
          <p className="panel-sub">{wedding.weekday}, {wedding.dateLong} · {wedding.timeRange}</p>
          <div className="map">
            <iframe src={mapsEmbed} title={`Map of ${wedding.venue.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
          <div className="actions">
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn">
              <Icon name="navigate" size={15} stroke={1.6} /> Get directions
            </a>
            <CalendarButton />
          </div>
        </section>

        {/* ============ RSVP ============ */}
        <section id="rsvp" className="panel bg-blue rise" aria-labelledby="h-rsvp">
          <Crest />
          <p className="kicker">Kindly reply</p>
          <h2 id="h-rsvp" className="section-title silver-text">RSVP</h2>
          <p className="panel-text">
            {wedding.rsvpBy ? `Please let us know by ${wedding.rsvpBy} if you can join us.` : "Please let us know if you can join us."}
          </p>
          <RsvpForm defaultName={guest} />
        </section>

        {/* ============ THANK YOU ============ */}
        <section id="footer" className="farewell rise" aria-labelledby="h-thanks">
          <ArchPhoto src="/assets/ocean-intro-poster.jpg" alt={`${coupleNames} in an underwater palace`} className="farewell-arch" />
          <h2 id="h-thanks" className="farewell-script">Thank you</h2>
          <p className="farewell-text">Your presence and prayers are the most precious gift. We can&apos;t wait to celebrate with you under the stars.</p>
          <Divider />
          <p className="farewell-names">With love, {coupleNames}</p>
          {wedding.contacts.length > 0 && (
            <div className="contacts">
              {wedding.contacts.map((c) => (
                <a key={c.href} href={c.href} {...(c.whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <Icon name={c.whatsapp ? "whatsapp" : "phone"} size={15} stroke={1.6} /> {c.label}
                </a>
              ))}
            </div>
          )}
          <span className="farewell-pearls" aria-hidden="true"><Pearl size={10} /><Pearl size={14} /><Pearl size={10} /></span>
          <img
            src="/assets/barakallah-dua.jpeg"
            alt="Barakallah — dua for marriage: Barakallahu lakuma wa baraka 'alaykuma wa jama'a bainakuma fi khayr. May Allah bless you both and shower His blessings upon you and may He unite you both in goodness."
            className="farewell-dua"
            loading="lazy"
          />
        </section>

        <footer className="credit">
          <p>Made with love for {coupleNames}</p>
          <p className="credit-promo">
            Want a beautiful wedding website like this? Create yours with{" "}
            <a href="https://wa.me/94707819074" target="_blank" rel="noreferrer">invitemint</a>
          </p>
        </footer>
      </main>

      {/* Background music: "Baraka Allahu Lakuma" (Maher Zain, female cover) */}
      <audio ref={audio} src="/assets/baraka-allahu-lakuma.mp3" loop preload="auto" />
      {phase !== "closed" && (
        <button type="button" className="music-btn" onClick={toggleMusic}
          aria-label={playing ? "Pause music" : "Play music"} aria-pressed={playing}>
          <Icon name="music" className="ic-on" />
          <Icon name="musicOff" className="ic-off" />
        </button>
      )}
    </>
  );
}
