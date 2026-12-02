import { useEffect, useRef, useState } from "react";
import "./App.css";

/* ---------- Content: edit this part to update the site ---------- */
// Your photo: copy it into the "public" folder and name it photo.jpg (or change the name here).
const PHOTO = "/photo.jpg";
const EMAIL = "kaurm08525@gmail.com";
// Paste your profile links between the quotes. Each link only shows once it is filled in.
const GITHUB_URL = "https://github.com/manpreetkaur80";
const LINKEDIN_URL = "https://www.linkedin.com/in/manpreet-kaur-sandhu-bb8b58375/";
const PHONE_LABEL = "+91 70167 66377";
const PHONE_LINK = "tel:+917016766377";

const projects = [
  { title: "Rakshak AI", kind: "Hackathon project", bg: "linear-gradient(135deg,#2F5596,#FFE9B8)", cols: 3, tiles: 6,
    text: "An emergency response platform that collects reports from many sources, prioritises incidents with AI and coordinates dispatch with live unit tracking on a map.",
    stack: "React, Node.js, Express, MongoDB Atlas, Socket.IO, JWT, Leaflet, Google Gemini",
    image: "/shots/rakshak-ai.webp", github: "https://github.com/manpreetkaur80/rakshak-AI", demo: "https://rakshak-ai-flame.vercel.app/" },
  { title: "HAVEN", kind: "Full-stack e-commerce store", bg: "linear-gradient(135deg,#1F3558,#8FB0DD)", cols: 3, tiles: 6,
    text: "A fashion store with a scroll-driven storefront, cart and checkout with Razorpay payments (test mode), order tracking and an admin panel.",
    stack: "React, Node.js, Express, MongoDB Atlas, Razorpay, Cloudinary, JWT",
    image: "/shots/haven.webp", github: "https://github.com/manpreetkaur80/Haven-Project", demo: "https://haven-kappa-wheat.vercel.app" },
  { title: "Shree Ganesh Motors", kind: "Full-stack MERN app", bg: "linear-gradient(135deg,#1c2f78,#d9772b)", cols: 3, tiles: 6,
    text: "A MERN app for a local automobile business to manage vehicle listings, customer inquiries and sell requests, with JWT login and an admin dashboard.",
    stack: "React, Node.js, Express, MongoDB Atlas, Cloudinary", image: "/shots/ganesh-motors.webp", github: "https://github.com/manpreetkaur80/shree-ganesh-motors", demo: "https://shree-ganesh-motors.vercel.app/" },
  { title: "Growth Within", kind: "Full-stack MERN app", bg: "linear-gradient(135deg,#3b1d7a,#16a58a)", cols: 2, tiles: 4,
    text: "A personal growth platform for journaling, habits, goals, planning and a vision board powered by the Unsplash API, with password reset by email.",
    stack: "React, Node.js, Express, MongoDB, JWT, Nodemailer", image: "/shots/growth-within.webp", github: "https://github.com/manpreetkaur80/Growth-within", demo: "https://growth-within-frontend.onrender.com/" },
  { title: "DigiPratibha", kind: "Hackathon project", bg: "linear-gradient(135deg,#0f3b57,#6d28d9)", cols: 4, tiles: 8,
    text: "A hackathon project: a portfolio builder where people create and manage professional portfolios, backed by a Node.js server.",
    stack: "HTML, CSS, JavaScript, Node.js, Express.js", image: "/shots/digipratibha.webp", github: "https://github.com/manpreetkaur80/digipratibha---a-no-code-portfolio-builder-", demo: "" },
];

const toolRows = [
  [["Re", "React"], ["Nd", "Node.js"], ["Ex", "Express"], ["Mo", "MongoDB"], ["Ms", "Mongoose"], ["JW", "JWT"], ["Cl", "Cloudinary"], ["Nm", "Nodemailer"]],
  [["JS", "JavaScript"], ["Py", "Python"], ["Jv", "Java"], ["C+", "C and C++"], ["Gi", "Git"], ["GH", "GitHub"], ["Pm", "Postman"], ["At", "MongoDB Atlas"]],
];

const experience = [
  { title: "Societal Intern, Udayan Care", when: "2026, Udayan Shalini Fellowship", text: "Four-member team running scholarship and career-awareness outreach: 12 sessions, 20 schools, 462 girls and 11 home visits." },
  { title: "Orientation speaker", when: "2025 and 2026", text: "Guided 200+ students with college advice." },
  { title: "College Food Fest coordinator", when: "2025", text: "Led planning and team coordination for 300+ attendees and 20+ teams." },
];

const hackathons = [
  ["Bit N Build’26, Gujarat Round", "19 Sep 2026"],
  ["Odoo × Parul University (virtual)", "10 May 2026"],
  ["TechSprint, GDGoC LDCE", "20 Jan 2026"],
  ["hackhertz 2025, SSIT College", "Nov 2025"],
  ["RotaHack 2025", "25–27 Jul 2025"],
  ["Smart India Hackathon", "2025"],
];

const certificates = [
  ["C-DAC, Diploma in Computer Languages", "2024–25"],
  ["IBM SkillsBuild, AI Agent Architect", "Jul 2025"],
  ["Python for Data Science bootcamp", "Jul 2025"],
  ["Deloitte / Forage job simulations", "Jul 2025"],
];

// Mini projects shown in the swipe deck. All of them live in one GitHub repository.
const MINI_REPO = "https://github.com/manpreetkaur80/React-project";
const miniProjects = [
  { title: "Weather app", text: "Search a city to see its temperature, humidity, wind, visibility and sunrise and sunset times.", tag: "React", bg: "#3f534a", image: "/shots/weather-app.png", github: MINI_REPO, live: "", fit: "contain" },
  { title: "To-do list", text: "Add tasks, mark them as completed and delete them.", tag: "React", bg: "linear-gradient(160deg,#c2185b,#f48fb1)", image: "/shots/todo-list.webp", github: MINI_REPO, live: "" },
  { title: "Quiz app", text: "A multiple-choice React quiz with a Next button.", tag: "React", bg: "linear-gradient(160deg,#1c3f94,#6aa6f5)", image: "/shots/quiz-app.webp", github: MINI_REPO, live: "" },
  { title: "Users manager", text: "Add, edit and delete users in a list.", tag: "React", bg: "linear-gradient(160deg,#2e7d32,#a5d6a7)", image: "/shots/users-app.webp", github: MINI_REPO, live: "" },
  { title: "Login form", text: "A login form that checks the input, for example it asks for at least 8 characters.", tag: "React", bg: "linear-gradient(160deg,#8e3b53,#f3c4c4)", image: "/shots/login-form.webp", github: MINI_REPO, live: "" },
];

const languages = ["English", "Hindi", "Gujarati", "Punjabi"];

const services = [
  ["Full-stack web apps", "React front-ends with Node, Express and MongoDB back-ends."],
  ["REST APIs and data", "Secure login with JWT, image upload, email and database design."],
  ["Responsive interfaces", "Clean layouts that work on phones, with light and dark themes."],
  ["Problem solving", "Data structures and algorithms, debugging and clean code."],
];
const steps = [
  ["Understand", "Start from what the user really needs."],
  ["Design", "Sketch the screens and plan the data."],
  ["Build", "React, Node and MongoDB, tested as I go."],
  ["Deliver", "Deploy it online and keep improving."],
];


/* ---------- Helpers ---------- */
const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Colours for the big project sections: one per project, in this order.
const palette = [
  { c: "#F5C21B", f: "#1B1612", b: "#E8381B" },
  { c: "#2547C9", f: "#FFF6DC", b: "#F5C21B" },
  { c: "#E8381B", f: "#FFF6DC", b: "#F5C21B" },
  { c: "#6B3A1E", f: "#FFF6DC", b: "#F5C21B" },
  { c: "#2FB34A", f: "#1B1612", b: "#E8381B" },
];

function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`rv ${className}`.trim()} {...rest}>{children}</Tag>;
}

// Sparkle star cursor (computers only). It hides over links, buttons and the swipe deck, where the normal pointer shows.
const Star = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 4C54 34 66 46 96 50 66 54 54 66 50 96 46 66 34 54 4 50 34 46 46 34 50 4Z" />
  </svg>
);

function Cursor() {
  const cs = useRef(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("cc");
    let cx = -100, cy = -100, target = null, raf = 0, dirty = false, timer;
    const frame = () => {
      raf = 0;
      if (dirty) { target = document.elementFromPoint(cx, cy); dirty = false; }
      const el = cs.current;
      if (!el) return;
      el.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      el.classList.toggle("off", !!(target && target.closest && target.closest("a,button,.dkw")));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const move = (e) => { cx = e.clientX; cy = e.clientY; target = e.target; schedule(); };
    const spin = () => {
      if (!cs.current) return;
      cs.current.classList.add("snip");
      clearTimeout(timer);
      timer = setTimeout(() => cs.current && cs.current.classList.remove("snip"), 400);
    };
    const scroll = () => { spin(); dirty = true; schedule(); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointerdown", spin);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointerdown", spin);
      clearTimeout(timer); cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cc");
    };
  }, []);
  return <div className="cs" ref={cs} style={{ transform: "translate3d(-100px,-100px,0)" }} aria-hidden="true"><Star /></div>;
}

// Coloured bar at the very top of the page. It fills as you scroll and changes colour with each project.
function ProgressBar() {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      const host = document.elementFromPoint(window.innerWidth / 2, 16);
      const zone = host && host.closest ? host.closest("[data-bar]") : null;
      if (bar.current) {
        bar.current.style.width = p * 100 + "%";
        bar.current.style.background = zone ? zone.dataset.bar : "#E8381B";
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="pbar" aria-hidden="true"><i ref={bar} /></div>;
}

/* ---------- Sections ---------- */
function Hero() {
  const [photo, setPhoto] = useState(true);
  return (
    <header className="hero" id="home">
      <p className="tag">Full-stack developer · Ahmedabad, India</p>
      <h1>Portfolio<sup>’26</sup></h1>
      <div className="hl">
        <p className="nm">Manpreet Kaur Sandhu</p>
        <p className="lede">MERN developer and computer engineering student who ships complete apps with React, Node and MongoDB.</p>
        <div className="btns">
          <a className="btn k" href="#work">See my work ↓</a>
          <a className="btn" href="#contact">Say hello</a>
        </div>
      </div>
      <div className="hr">
        <span className="blob y" /><span className="blob b" />
        <div className="pol hpol">
          <div className="ph">
            {photo ? <img src={PHOTO} alt="Manpreet Kaur Sandhu" onError={() => setPhoto(false)} /> : <span aria-hidden="true">MK</span>}
          </div>
        </div>
        <div className="sticker" aria-hidden="true"><span>Open to internships</span></div>
      </div>
    </header>
  );
}

function Project({ p, i }) {
  const pal = palette[i % palette.length];
  const link = p.demo || p.github;
  return (
    <article className={"proj" + (i % 2 ? " flip" : "")} data-bar={pal.b} style={{ "--c": pal.c, "--f": pal.f, "--rot": i % 2 ? "2deg" : "-2deg", "--len": Math.max(...p.title.split(" ").map((w) => w.length)) }}>
      <span className="pnum" aria-hidden="true">0{i + 1}</span>
      <div className="pin">
        <div className="ptxt">
          <p className="plab">Project 0{i + 1} · {p.kind}</p>
          <h2 className="ptitle">{p.title}</h2>
          <p className="pdesc">{p.text}</p>
          <ul className="chips">{p.stack.split(", ").map((s) => <li key={s}>{s}</li>)}</ul>
          <div className="pbtn">
            {p.demo && <a className="btn k" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
            {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
          </div>
        </div>
        <Reveal className="pwrap">
          <div className="pframe" style={{ background: p.bg, "--cols": p.cols }}>
            <b />{Array.from({ length: p.tiles }, (_, k) => <i key={k} />)}
            {p.image && <img src={p.image} alt={`${p.title} screenshot`} onError={(e) => { e.currentTarget.style.display = "none"; }} />}
          </div>
          {link && <a className="burst" href={link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title}`}>View</a>}
        </Reveal>
      </div>
    </article>
  );
}

function Work() {
  return (
    <>
      <section id="work" className="wintro">
        <div className="w">
          <p className="eyebrow">Selected work</p>
          <h2 className="big">Every project<br />has a story.</h2>
          <p className="sub">Scroll down. Each one gets its own space.{GITHUB_URL && <> <a className="ul" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">All my code is on GitHub ↗</a></>}</p>
        </div>
      </section>
      {projects.map((p, i) => <Project key={p.title} p={p} i={i} />)}
    </>
  );
}

function About() {
  const [photo, setPhoto] = useState(true);
  return (
    <section id="about" className="about">
      <div className="w">
        <p className="eyebrow">About</p>
        <h2 className="big">Hi, I’m <mark>Manpreet</mark>.</h2>
        <div className="agrid">
          <div>
            <Reveal as="p">I’m a B.E. Computer Science Engineering student at New L J Institute of Engineering and Technology, with a CPI of 9.61 out of 10.</Reveal>
            <Reveal as="p">I work across the MERN stack, from React screens to Express APIs and MongoDB data, and I practise data structures and algorithms to sharpen how I solve problems.</Reveal>
            <Reveal as="p">Beyond code, I worked with Udayan Care on school outreach that reached 462 girls across 20 schools, and I’ve spoken to 200+ students at college orientations.</Reveal>
            <Reveal as="p">Now I’m looking for an internship where I can build real features with a team.</Reveal>
          </div>
          <Reveal className="pol apol">
            <div className="ph">
              {photo ? <img src={PHOTO} alt="Manpreet Kaur Sandhu" onError={() => setPhoto(false)} /> : <span aria-hidden="true">MK</span>}
            </div>
          </Reveal>
        </div>
        <div className="stats">
          <Reveal><b>9.61</b><span>CPI out of 10</span></Reveal>
          <Reveal><b>6</b><span>Hackathons</span></Reveal>
          <Reveal><b>462</b><span>Girls reached with Udayan Care</span></Reveal>
          <Reveal><b>20+</b><span>Projects built</span></Reveal>
        </div>
        <h3 className="sh">How I work</h3>
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t}><b>0{i + 1}</b><h4>{t}</h4><p>{d}</p></Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="w">
        <p className="eyebrow">Toolbox</p>
        <h2 className="big">Tools I work with</h2>
      </div>
      <div className="mq">
        {toolRows.map((row, i) => (
          <div className={`mr${i ? " rev" : ""}`} key={i}>
            {[...row, ...row].map(([, name], k) => <span className="chip" key={k}>{name}</span>)}
          </div>
        ))}
      </div>
    </section>
  );
}

// Swipe deck: drag the top card away (or use the buttons) to reveal the next one.
function Mini() {
  const n = miniProjects.length;
  const [order, setOrder] = useState(() => miniProjects.map((_, i) => i));
  const cards = useRef([]);
  const deck = useRef(null);
  const drag = useRef(null);
  const busy = useRef(false);
  const [hint, setHint] = useState("");
  const slot = (pos) => { const s = Math.min(pos, 2); return `translateY(${-s * 14}px) scale(${1 - s * 0.05})`; };

  // Keep the deck as tall as its tallest card so the buttons sit right under it.
  useEffect(() => {
    const fit = () => {
      let m = 0;
      cards.current.forEach((c) => { if (c) m = Math.max(m, c.offsetHeight); });
      if (deck.current) deck.current.style.height = m + "px";
    };
    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("load", fit);
    if (document.fonts) document.fonts.ready.then(fit);
    return () => { window.removeEventListener("resize", fit); window.removeEventListener("load", fit); };
  }, []);

  const next = (dir = 1) => {
    if (busy.current) return;
    busy.current = true;
    const el = cards.current[order[0]];
    el.classList.remove("drag");
    el.style.transform = `translateX(${dir * 130}%) rotate(${dir * 14}deg)`;
    el.classList.add("gone");
    setTimeout(() => { setOrder((o) => [...o.slice(1), o[0]]); setHint(""); busy.current = false; }, prefersReducedMotion() ? 0 : 300);
  };
  const prev = () => { if (!busy.current) { setHint(""); setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]); } };

  const down = (e) => {
    if (busy.current || (e.target.closest && e.target.closest("a,button"))) return;
    const el = cards.current[order[0]];
    drag.current = { x: e.clientX, el, dx: 0 };
    el.classList.add("drag");
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    d.dx = e.clientX - d.x;
    d.el.style.transform = `translateX(${d.dx}px) rotate(${d.dx / 18}deg)`;
  };
  const end = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    d.el.classList.remove("drag");
    if (Math.abs(d.dx) > 80) next(d.dx > 0 ? 1 : -1);
    else { d.el.style.transform = slot(0); if (Math.abs(d.dx) < 6) tap(); }
  };
  const tap = () => {
    const p = miniProjects[order[0]];
    const url = p.live || p.github;
    if (url) window.open(url, "_blank", "noopener");
    else setHint(`No link added for ${p.title} yet.`);
  };
  const key = (e) => { if (e.key === "ArrowRight") next(1); if (e.key === "ArrowLeft") prev(); };

  return (
    <section id="playground" className="mini">
      <div className="w">
        <p className="eyebrow">PRACTICE</p>
        <h2>Mini projects</h2>
        <p className="sub">Small builds where I practised one idea at a time. Swipe the top card away, or use the buttons.</p>
      </div>
      <div className="dkw" ref={deck} tabIndex={0} aria-label="Mini projects deck" onKeyDown={key}
        onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
        {miniProjects.map((p, i) => {
          const pos = order.indexOf(i);
          return (
            <article key={p.title} ref={(el) => (cards.current[i] = el)} className={"dc" + (pos === 0 ? " top" : "")}
              inert={pos !== 0 ? "" : undefined}
              style={{ zIndex: n - pos, opacity: pos > 2 ? 0 : 1, transform: slot(pos) }}>
              <div className="ms" style={{ background: p.bg }}>
                {p.image ? <img src={p.image} alt={`${p.title} screenshot`} style={p.fit ? { objectFit: p.fit, objectPosition: "center" } : undefined} /> : <><b />{Array.from({ length: 6 }, (_, k) => <i key={k} />)}</>}
                <span className="badge">0{i + 1} / 0{n}</span>
              </div>
              <div className="mi">
                <div><h3>{p.title}</h3><p>{p.tag}</p><p className="tx">{p.text}</p></div>
                <div className="ml">
                  {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
                  {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live {"\u2197"}</a>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="dctl">
        <button type="button" aria-label="Previous project" onClick={prev}>{"\u2190"}</button>
        <span>0{order[0] + 1} / 0{n}</span>
        <button type="button" aria-label="Next project" onClick={() => next(1)}>{"\u2192"}</button>
      </div>
      <p className="sub" aria-live="polite" style={{ minHeight: "1.7em", marginTop: ".6rem" }}>{hint}</p>
    </section>
  );
}


function More() {
  const Rows = ({ items }) => (
    <ul className="rows">
      {items.map(([n, w]) => <Reveal as="li" key={n}><b>{n}</b><span>{w}</span></Reveal>)}
    </ul>
  );
  return (
    <section className="more">
      <div className="w">
        <div className="m3">
          <div className="c3">
            <h3>Experience</h3>
            <ul className="tl">
              {experience.map((e) => (
                <Reveal as="li" key={e.title}><h4>{e.title}</h4><span>{e.when}</span><p>{e.text}</p></Reveal>
              ))}
            </ul>
          </div>
          <div className="c3"><h3>Hackathons</h3><Rows items={hackathons} /></div>
          <div className="c3"><h3>Certificates</h3><Rows items={certificates} /></div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact" data-bar="#F5C21B">
      <p className="eyebrow">Contact</p>
      <h2 className="big">Let’s make something together</h2>
      <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <a className="tel" href={PHONE_LINK}>{PHONE_LABEL}</a>
      <div className="btns mid">
        {GITHUB_URL && <a className="btn" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
        {LINKEDIN_URL && <a className="btn" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="lg">
        <span>Languages</span>
        <ul>{languages.map((l) => <li key={l}>{l}</li>)}</ul>
      </div>
      <p>© 2026 Manpreet Kaur Sandhu</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Cursor />
      <ProgressBar />
      <Hero />
      <Work />
      <About />
      <Skills />
      <Mini />
      <More />
      <Contact />
      <Footer />
    </>
  );
}
