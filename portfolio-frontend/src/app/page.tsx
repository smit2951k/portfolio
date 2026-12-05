'use client';

import { useEffect, useRef, useState } from 'react';

const projects = [
  { number: '01', name: 'MULTI-THREAT', type: 'Security platform', year: '2026', description: 'An independently built security-focused web experience. Designed around clarity, structure and making complex information easier to navigate.', href: 'https://multi-threat.vercel.app', stack: ['Next.js', 'React', 'UI Engineering'], tone: 'mint', mark: 'MT', detail: 'INDEPENDENT BUILD' },
  { number: '02', name: 'SMARTCAFE', type: 'Hospitality web experience', year: '2026', description: 'A digital café concept exploring customer ordering, table-based journeys and an administration experience.', href: 'https://smartcafe-5t19qedh1-smit2951ks-projects.vercel.app/', stack: ['Web App', 'Firebase', 'Product UI'], tone: 'sand', mark: 'SC', detail: 'PRODUCT EXPERIMENT' },
  { number: '03', name: 'PORTFOLIO', type: 'Personal digital space', year: '2026', description: 'An evolving home for selected builds, experiments and the craft of making thoughtful experiences for the web.', href: 'https://smit-khaki.vercel.app', stack: ['Frontend', 'Interaction', 'Design'], tone: 'blue', mark: 'CS', detail: 'PERSONAL PROJECT' },
];

const skills = ['JavaScript', 'React', 'Next.js', 'HTML & CSS', 'Python', 'Java', 'SQL', 'Git', 'Tailwind CSS'];
const chapters = [
  ['intro', '01', 'The beginning'], ['logos', '02', 'Logos & marks'], ['branding', '03', 'Branding'],
  ['work', '04', 'Web design'], ['social', '05', 'Social media'], ['packaging', '06', 'Packaging'],
  ['streetwear', '07', 'Streetwear'], ['contact', '08', 'Contact'],
];

function ProjectCard({ project }: { project: typeof projects[number] }) {
  return <article className="project-card">
    <a className="project-art-link" href={project.href} target="_blank" rel="noreferrer" aria-label={'Open ' + project.name}>
      <div className={'project-art art-' + project.tone}>
        <span className="art-kicker">SELECTED WORK / {project.number}</span>
        <span className="art-index">{project.detail}</span>
        <div className="art-orb"><div className="art-orb-inner" /></div>
        <span className="art-monogram">{project.mark}</span>
        <span className="art-arrow">↗</span>
        <span className="art-footer">CHAUHAN SMIT — {project.year}</span>
      </div>
    </a>
    <div className="project-copy">
      <div className="project-copy-top"><span>{project.number} / {project.year}</span><span>{project.type}</span></div>
      <h3>{project.name}</h3><p>{project.description}</p>
      <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      <a className="text-link" href={project.href} target="_blank" rel="noreferrer">EXPLORE PROJECT <span>↗</span></a>
    </div>
  </article>;
}

export default function Home() {
  const [active, setActive] = useState('intro');
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState('');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorHover, setCursorHover] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0 });

  useEffect(() => {
    const updateClock = () => setClock(new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()));
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = (entry.target as HTMLElement).id;
        if (id) setActive(id);
        entry.target.classList.add('in-view');
      }
    }), { threshold: 0.2 });
    document.querySelectorAll('[data-reveal], .chapter').forEach(node => observer.observe(node));
    const onMove = (event: MouseEvent) => {
      setPointer({ x: event.clientX, y: event.clientY });
      setCursorVisible(true);
    };
    const onLeave = () => setCursorVisible(false);
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    const onPointerOver = (event: PointerEvent) => setCursorHover(Boolean((event.target as HTMLElement | null)?.closest('a, button')));
    const onPointerOut = (event: PointerEvent) => {
      if (!(event.relatedTarget as HTMLElement | null)?.closest('a, button')) setCursorHover(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('pointerover', onPointerOver);
    window.addEventListener('pointerout', onPointerOut);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.clearInterval(timer); observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('pointerout', onPointerOut);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const goTo = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  const tiltObject = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    event.currentTarget.style.setProperty('--tilt-x', (y * -13).toFixed(2) + 'deg');
    event.currentTarget.style.setProperty('--tilt-y', (x * 17).toFixed(2) + 'deg');
  };
  const resetTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };
  const magneticMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mag-x', ((event.clientX - rect.left - rect.width / 2) * .18).toFixed(1) + 'px');
    event.currentTarget.style.setProperty('--mag-y', ((event.clientY - rect.top - rect.height / 2) * .18).toFixed(1) + 'px');
  };
  const onDragStart = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = galleryRef.current;
    if (!el) return;
    drag.current = { down: true, x: event.clientX, left: el.scrollLeft };
    el.classList.add('is-dragging');
    el.setPointerCapture(event.pointerId);
  };
  const onDragMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = galleryRef.current;
    if (!el || !drag.current.down) return;
    el.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
  };
  const onDragEnd = () => { drag.current.down = false; galleryRef.current?.classList.remove('is-dragging'); };

  return <main>
    <a className="skip-link" href="#about">SKIP TO CONTENT</a>
    <div className="scroll-progress" aria-hidden="true"><span style={{ width: scrollProgress + '%' }} /></div>
    <div className="grain" aria-hidden="true" />
    <div className={'custom-cursor ' + (cursorVisible ? 'cursor-visible' : '') + (cursorHover ? ' cursor-hover' : '')} style={{ transform: 'translate3d(' + (pointer.x - 12) + 'px,' + (pointer.y - 12) + 'px,0)' }} />
    <header className="site-header">
      <button className="wordmark" onClick={() => goTo('intro')}>CS<span>®</span></button>
      <div className="header-status"><i /> OPEN TO INTERNSHIPS & OPPORTUNITIES</div>
      <div className="header-tools"><span className="local-time">{clock || '— —'}</span><button className="menu-toggle" aria-expanded={menuOpen} aria-controls="chapter-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'CLOSE −' : 'MENU +'}</button></div>
    </header>

    <nav id="chapter-menu" className={'menu-panel ' + (menuOpen ? 'menu-open' : '')} aria-hidden={!menuOpen}>
      <div className="menu-topline"><span>CONTENTS / 2026</span><span>CHOOSE YOUR CHAPTER</span></div>
      {chapters.map(([id, number, label]) => <button key={id} onClick={() => goTo(id)}><span>{number}</span>{label}<i>↗</i></button>)}
      <p>CHAUHAN SMIT — DIGITAL PORTFOLIO</p>
    </nav>

    <aside className="chapter-rail">{chapters.map(([id, number]) => <button key={id} className={active === id ? 'rail-active' : ''} onClick={() => goTo(id)} aria-label={'Go to chapter ' + number}><span>{number}</span></button>)}</aside>

    <section className="hero chapter" id="intro">
      <div className="hero-meta"><span>INDEPENDENT DEVELOPER / INDIA</span><span>21°07′ N — 73°06′ E</span></div>
      <div className="hero-stage">
        <div className="hero-copy">
          <p className="eyebrow reveal-word">A DIGITAL STORY BY CHAUHAN SMIT</p>
          <h1><span>BUILDING</span><span className="hero-second">WHAT'S <em>NEXT.</em></span></h1>
          <div className="hero-bottom"><p>Curiosity in mind.<br />Purpose in every pixel.</p><button className="circle-cta" onClick={() => goTo('about')} onPointerMove={magneticMove} onPointerLeave={(event) => { event.currentTarget.style.setProperty('--mag-x', '0px'); event.currentTarget.style.setProperty('--mag-y', '0px'); }} aria-label="Scroll to about section">↓</button><span>SCROLL TO EXPLORE<br />THE STORY</span></div>
        </div>
        <div className="hero-object" role="img" aria-label="Abstract sage-green 3D sculpture" onPointerMove={tiltObject} onPointerLeave={resetTilt}>
          <div className="object-halo halo-a" /><div className="object-halo halo-b" />
          <div className="object-core"><div className="core-face face-a" /><div className="core-face face-b" /><div className="core-glint" /></div>
          <span className="object-label label-a">IDEAS → INTERFACES</span><span className="object-label label-b">DESIGN / DEVELOP / REPEAT</span>
          <span className="object-cross">✳</span>
        </div>
      </div>
      <div className="hero-bottomline"><span>PORTFOLIO / 2026—27</span><span>SCROLL OR SELECT A CHAPTER</span><span>01 — 08</span></div>
      <div className="hero-side-note">MAKING THE DIGITAL FEEL HUMAN</div>
    </section>

    <div className="marquee marquee-top"><div className="marquee-track"><span>THINK / DESIGN / BUILD <b>✳</b> THINK / DESIGN / BUILD <b>✳</b> THINK / DESIGN / BUILD <b>✳</b> THINK / DESIGN / BUILD <b>✳</b></span></div></div>

    <section className="about section-pad" id="about">
      <div className="section-top"><span>CHAPTER 02 / THE PERSON</span><span>01 — A LITTLE CONTEXT</span></div>
      <div className="about-layout">
        <div className="about-heading" data-reveal><p className="eyebrow">HELLO, I'M SMIT</p><h2>Curious<br />by <em>nature.</em></h2><div className="about-stamp">BARDOLI<br />INDIA <b>✳</b></div></div>
        <div className="about-copy" data-reveal><p className="about-lead">I’m a web developer and Diploma in Information Technology student who enjoys turning ideas into useful, considered digital experiences.</p><p>My world lives between frontend development, interface design and experimentation. I enjoy understanding how things work, learning new tools and refining the details that make a product feel effortless.</p>
          <div className="about-facts"><div><span>01 / CURRENTLY</span><b>Diploma in Information Technology</b></div><div><span>02 / FOCUS</span><b>Frontend & Full-stack Development</b></div><div><span>03 / BASED IN</span><b>Bardoli, Gujarat, India</b></div></div>
        </div>
      </div>
      <div className="skills-panel" data-reveal><div className="skills-heading"><span>THE TOOLKIT</span><span>ALWAYS LEARNING ↗</span></div><div className="skill-grid">{skills.map((skill, i) => <div key={skill}><small>0{i + 1}</small><span>{skill}</span><b>↗</b></div>)}</div></div>
    </section>

    <section className="identity chapter section-pad" id="logos">
      <div className="section-top"><span>CHAPTER 02 / LOGOS & MARKS</span><span>02 — FORM MEETS FEELING</span></div>
      <div className="identity-intro" data-reveal><p className="eyebrow">BEYOND THE SCREEN</p><h2>Every detail<br />has a <em>feeling.</em></h2><p className="identity-note">A small visual playground inspired by the things I love about design: contrast, texture, rhythm and a little unexpected movement.</p></div>
      <div className="identity-board">
        <div className="identity-tile tile-type" data-reveal><span>01 / TYPOGRAPHY</span><strong>Aa</strong><p>LOUD WHEN IT MATTERS.<br />QUIET WHEN IT SHOULD.</p></div>
        <div className="identity-tile tile-shape" data-reveal><span>02 / FORM STUDY</span><div className="shape-stack"><i /><i /><i /></div><p>FORM / DEPTH / MOVEMENT</p></div>
        <div className="identity-tile tile-colour" data-reveal><span>03 / PALETTE</span><div className="swatches"><i /><i /><i /><i /></div><p>CHARCOAL · SAGE · WARM LIGHT</p></div>
      </div>
    </section>


    <section className="branding chapter section-pad" id="branding">
      <div className="section-top"><span>CHAPTER 03 / BRANDING</span><span>03 — BUILDING A WORLD</span></div>
      <div className="branding-head" data-reveal><p className="eyebrow">IDENTITY IS MORE THAN A LOGO</p><h2>A feeling<br />you can <em>recognise.</em></h2><p>From a visual mark to the smallest interface detail, a strong identity creates one clear and memorable world.</p></div>
      <div className="brand-system">
        <div className="brand-panel brand-dark" data-reveal><span>01 / THE FOUNDATION</span><strong>CS<span>®</span></strong><small>CHAUHAN SMIT — DIGITAL CRAFT</small></div>
        <div className="brand-panel brand-light" data-reveal><span>02 / THE PRINCIPLE</span><strong>LESS,<br /><i>BUT BETTER.</i></strong><small>CLARITY / CONSISTENCY / CHARACTER</small></div>
      </div>
    </section>
\n    <section className="work chapter section-pad" id="work">
      <div className="section-top"><span>CHAPTER 04 / WEB DESIGN</span><span>03 — SELECTED BUILDS</span></div>
      <div className="work-heading" data-reveal><div><p className="eyebrow">MADE WITH CURIOSITY</p><h2>Selected<br /><em>work.</em><sup>(03)</sup></h2></div><p>Real projects, independent experiments<br />and ideas brought to life with code.</p></div>
      <div className="project-gallery" ref={galleryRef} onPointerDown={onDragStart} onPointerMove={onDragMove} onPointerUp={onDragEnd} onPointerCancel={onDragEnd}>
        {projects.map(project => <ProjectCard key={project.number} project={project} />)}
      </div>
      <div className="gallery-hint"><span>DRAG TO EXPLORE</span><span>← SWIPE / DRAG →</span><span>03 PROJECTS</span></div>
    </section>

    <section className="statement"><div className="statement-orbit" /><p data-reveal>NOT JUST<br />HOW IT <em>WORKS.</em><br />HOW IT <em>FEELS.</em></p><span className="statement-caption">A PRINCIPLE I BRING TO EVERY BUILD — ✳</span></section>

    <section className="social chapter section-pad" id="social">
      <div className="section-top"><span>CHAPTER 05 / SOCIAL MEDIA</span><span>04 — THE PLAYGROUND</span></div>
      <div className="social-layout"><div data-reveal><p className="eyebrow">ALWAYS EXPLORING</p><h2>Keep<br />making<br /><em>noise.</em></h2></div><div className="experiment-stack" data-reveal>
        <div className="experiment exp-one"><span>VISUAL STUDY / 001</span><strong>MAKE<br />IT<br /><i>MATTER.</i></strong><small>TYPE / COMPOSITION / CONTRAST</small></div>
        <div className="experiment exp-two"><span>FORM STUDY / 002</span><div className="wire-sphere" /><small>SPACE / LIGHT / DIMENSION</small></div>
        <div className="experiment exp-three"><span>COLOUR STUDY / 003</span><div className="colour-disc" /><small>MOOD / TONE / ENERGY</small></div>
      </div></div>
      <div className="social-footnote">AN OPEN SPACE FOR FUTURE BRAND, SOCIAL, PACKAGING & STREETWEAR EXPLORATIONS.</div>
    </section>


    <section className="packaging chapter section-pad" id="packaging">
      <div className="section-top"><span>CHAPTER 06 / PACKAGING</span><span>06 — OBJECT & EXPERIENCE</span></div>
      <div className="packaging-layout"><div data-reveal><p className="eyebrow">DESIGN THAT LIVES OFF-SCREEN</p><h2>Made to<br /><em>be felt.</em></h2><p className="packaging-copy">A concept study in shape, material and the moment a digital idea becomes something tangible.</p></div><div className="package-scene" data-reveal><div className="package-box"><i /><span>FORM<br />FOLLOWS<br />FEELING</span></div><div className="package-cylinder" /><small>PACKAGING STUDY / 001</small></div></div>
    </section>

    <section className="streetwear chapter section-pad" id="streetwear">
      <div className="section-top"><span>CHAPTER 07 / STREETWEAR</span><span>07 — EXPRESSION IN MOTION</span></div>
      <div className="streetwear-layout"><div className="streetwear-poster" data-reveal><span>STREET CULTURE / VISUAL STUDY</span><strong>MOVE<br />WITH<br /><i>INTENT.</i></strong><small>CHAUHAN SMIT — EXPERIMENTAL SERIES</small><div className="poster-ring" /></div><div className="streetwear-copy" data-reveal><p className="eyebrow">A DIFFERENT KIND OF CANVAS</p><h2>Wear your<br /><em>point of view.</em></h2><p>Exploring bold typography, graphic placement and visual attitude through an independent streetwear-inspired direction.</p></div></div>
    </section>

    <section className="approach section-pad" id="approach">
      <div className="section-top"><span>A NOTE ON MY PROCESS</span><span>05 — HOW I APPROACH A BUILD</span></div>
      <div className="approach-layout"><h2 data-reveal>Make it<br /><em>matter.</em></h2><div className="approach-list" data-reveal>
        <article><span>01</span><div><h3>Understand first</h3><p>Start with the problem, the people and what a successful outcome should feel like.</p></div><b>↗</b></article>
        <article><span>02</span><div><h3>Design with intent</h3><p>Give every element a reason to exist. Make the experience clear, considered and accessible.</p></div><b>↗</b></article>
        <article><span>03</span><div><h3>Build & refine</h3><p>Write maintainable code, test the details and keep improving until the experience feels right.</p></div><b>↗</b></article>
      </div></div>
    </section>

    <footer className="contact chapter" id="contact">
      <div className="section-top"><span>CHAPTER 08 / CONTACT</span><span>06 — LET'S CONNECT</span></div>
      <div className="contact-content"><p className="eyebrow" data-reveal>HAVE AN IDEA, A ROLE OR AN OPPORTUNITY?</p><h2 data-reveal>LET'S MAKE<br /><em>IT REAL.</em></h2><a className="contact-link" href="https://www.linkedin.com/in/smit-chauhan-812929428" target="_blank" rel="noreferrer">CONNECT WITH ME <span>↗</span></a></div>
      <div className="availability"><span className="availability-dot" /> OPEN TO INTERNSHIPS & COLLABORATIONS <span>BASED IN INDIA · WORKING EVERYWHERE</span></div>
      <div className="footer-bottom"><a href="https://www.linkedin.com/in/smit-chauhan-812929428" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/smit2951k" target="_blank" rel="noreferrer">GITHUB ↗</a><span>DESIGNED & BUILT BY CHAUHAN SMIT</span><button onClick={() => goTo('intro')}>BACK TO TOP ↑</button></div>
    </footer>
  </main>;
}
