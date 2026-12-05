'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const chapters = [
  ['intro','01','Introduction'],['logos','02','Logos & marks'],['branding','03','Visual identity'],
  ['work','04','Web design'],['social','05','Social media'],['packaging','06','Packaging'],
  ['streetwear','07','Streetwear'],['contact','08','Contact'],
] as const;

const projects = [
  { n:'01 / 03', name:'Multi-Threat', category:'Security platform', year:'2026', description:'An independently built security-focused web experience. A focused interface for presenting complex threat information with clarity.', caseStudy:{focus:'A security-focused product experience built independently from concept through frontend implementation.',approach:'Structured the interface around clear information hierarchy and a focused, readable presentation of threat-related content.',learning:'Owning the build strengthened end-to-end frontend problem solving, iteration and product thinking.'}, stack:['Next.js','React','UI Engineering'], href:'https://multi-threat.vercel.app', code:'MT', color:'mint', status:'INDEPENDENT BUILD' },
  { n:'02 / 03', name:'SmartCafe', category:'Hospitality web app', year:'2026', description:'A café concept exploring customer ordering, table-based journeys and an administration experience.', caseStudy:{focus:'Explore a hospitality flow that connects customer ordering with table-based journeys and an admin experience.',approach:'Developed the web experience around the customer and admin sides, using Firebase as part of the application stack.',learning:'The project surfaced practical lessons around authentication, deployment configuration and keeping customer journeys simple.'}, stack:['Web App','Firebase','Product UI'], href:'https://smartcafe-5t19qedh1-smit2951ks-projects.vercel.app/', code:'SC', color:'ochre', status:'PRODUCT EXPERIMENT' },
  { n:'03 / 03', name:'Personal portfolio', category:'Personal digital space', year:'2026', description:'An evolving home for selected builds, experiments and the craft of making thoughtful experiences for the web.', caseStudy:{focus:'Create a personal platform to present selected projects, skills and an evolving developer identity.',approach:'Use a chapter-based editorial layout, responsive composition and interaction-led presentation to give each project its own space.',learning:'The portfolio is an ongoing exercise in balancing visual direction, performance, accessibility and maintainable frontend code.'}, stack:['Next.js','Frontend','Interaction'], href:'https://smit-khaki.vercel.app', code:'CS', color:'blue', status:'PERSONAL PROJECT' },
];

const marks = [
  ['CS','PERSONAL WORDMARK','CHAUHAN SMIT'],['MT','PRODUCT MARK','MULTI-THREAT'],['SC','APP IDENTITY','SMARTCAFE'],
  ['01','TYPE STUDY','EDITORIAL'],['↗','SYMBOL STUDY','DIRECTION'],['✳','FORM STUDY','MOVEMENT'],
];

function ProjectSlide({p}:{p:typeof projects[number]}) {
  return <motion.article className="project-slide" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
    <a href={p.href} target="_blank" rel="noreferrer" className={'project-visual visual-'+p.color} aria-label={'Open '+p.name}>
      <div className="visual-top"><span>SELECTED BUILD / {p.n}</span><span>{p.status}</span></div>
      <div className="browser-frame"><div className="browser-bar"><i/><i/><i/><span>{p.name.toLowerCase().replaceAll(' ','-')}.app</span></div><div className="browser-content"><small>CHAUHAN SMIT / DIGITAL WORK</small><strong>{p.code}</strong><b>{p.name}</b><span>DESIGN · DEVELOP · REFINE</span></div></div>
      <span className="visual-index">↗</span><span className="visual-foot">OPEN PROJECT / {p.year}</span>
    </a>
    <div className="project-description">
      <div className="project-meta"><span>{p.n}</span><span>{p.category}</span></div>
      <div className="project-specs"><div><small>PROJECT TYPE</small><b>{p.category}</b></div><div><small>YEAR</small><b>{p.year}</b></div><div><small>STATUS</small><b>{p.status}</b></div></div>
      <h3>{p.name}</h3><p>{p.description}</p><details className="case-study"><summary>EXPLORE CASE STUDY <span>＋</span></summary><div><small>PROJECT FOCUS</small><p>{p.caseStudy.focus}</p><small>APPROACH</small><p>{p.caseStudy.approach}</p><small>WHAT I LEARNED</small><p>{p.caseStudy.learning}</p></div></details>
      <ul>{p.stack.map(x=><li key={x}>{x}</li>)}</ul>
      <a className="under-link" href={p.href} target="_blank" rel="noreferrer">VIEW LIVE PROJECT <span>↗</span></a>
    </div>
  </motion.article>;
}

export default function Home() {
  const [active,setActive]=useState('intro');
  const [introLoading,setIntroLoading]=useState(true);
  const [menuOpen,setMenuOpen]=useState(false);
  const [clock,setClock]=useState('');
  const [currentMark,setCurrentMark]=useState(0);
  const [shirt,setShirt]=useState(0);
  const gallery=useRef<HTMLDivElement>(null);
  const drag=useRef({down:false,x:0,left:0});
  const markGallery=useRef<HTMLDivElement>(null);
  const shirts=['FORM / 01','FORM / 02','FORM / 03','FORM / 04'];

  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const tick=()=>setClock(new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()));
    tick();const timer=window.setInterval(tick,30000);
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis:Lenis|undefined;
    let raf:((time:number)=>void)|undefined;
    if(!reduced){
      lenis=new Lenis({lerp:0.085,smoothWheel:true, wheelMultiplier:0.9});
      lenis.on('scroll',ScrollTrigger.update);
      raf=(time)=>lenis?.raf(time*1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }
    const triggers:ScrollTrigger[]=[];
    const introTimer=window.setTimeout(()=>setIntroLoading(false),1550);
    if(!reduced){
      // A slow, editorial camera move gives the opening its cinematic depth.
      gsap.to('.hero-art',{yPercent:26,rotate:13,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
      // Editorial reveal choreography: stagger visual systems as each chapter enters.
      gsap.utils.toArray<HTMLElement>('.mark-card,.social-poster,.brand-board>div').forEach((card)=>{
        const tween=gsap.fromTo(card,{y:58,rotateX:7,autoAlpha:0,scale:.96},{y:0,rotateX:0,autoAlpha:1,scale:1,duration:1.05,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 92%',toggleActions:'play none none reverse'}});
        if(tween.scrollTrigger)triggers.push(tween.scrollTrigger);
      });
      gsap.utils.toArray<HTMLElement>('.project-slide').forEach((slide)=>{
        const visual=slide.querySelector('.project-visual');
        const copy=slide.querySelector('.project-description');
        if(visual){const tween=gsap.fromTo(visual,{clipPath:'inset(12% 8% 12% 8%)',scale:.92},{clipPath:'inset(0% 0% 0% 0%)',scale:1,duration:1.3,ease:'power4.out',scrollTrigger:{trigger:slide,start:'top 82%'}});if(tween.scrollTrigger)triggers.push(tween.scrollTrigger);}
        if(copy){const tween=gsap.fromTo(copy,{y:42,autoAlpha:0},{y:0,autoAlpha:1,duration:1,ease:'power3.out',scrollTrigger:{trigger:slide,start:'top 78%'}});if(tween.scrollTrigger)triggers.push(tween.scrollTrigger);}
      });
      gsap.fromTo('.hero-main .overline',{y:18,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,delay:.15,ease:'power3.out'});
      gsap.fromTo('.hero h1',{y:70,autoAlpha:0,filter:'blur(12px)'},{y:0,autoAlpha:1,filter:'blur(0px)',duration:1.35,delay:.25,ease:'power4.out'});
      gsap.fromTo('.hero-intro',{y:28,autoAlpha:0},{y:0,autoAlpha:1,duration:1,delay:.55,ease:'power3.out'});
      gsap.to('.hero-ring',{rotate:335,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1.5}});
      const headings=gsap.utils.toArray<HTMLElement>('.chapter h2');
      headings.forEach((heading)=>{
        const tween=gsap.fromTo(heading,{clipPath:'inset(0 0 100% 0)',y:48},{clipPath:'inset(0 0 0% 0)',y:0,duration:1.25,ease:'power4.out',scrollTrigger:{trigger:heading,start:'top 88%',toggleActions:'play none none reverse'}});
        if(tween.scrollTrigger)triggers.push(tween.scrollTrigger);
      });
      const depthLayers=gsap.utils.toArray<HTMLElement>('.hero-disc,.poster-orb,.jar,.tee');
      depthLayers.forEach((layer,i)=>{
        const tween=gsap.to(layer,{y:i%2===0?-34:26,rotate:i%2===0?8:-5,ease:'none',scrollTrigger:{trigger:layer.closest('.chapter')||layer,start:'top bottom',end:'bottom top',scrub:1.4}});
        if(tween.scrollTrigger)triggers.push(tween.scrollTrigger);
      });
      // Fine-pointer tilt is intentionally disabled on touch devices.
      if(window.matchMedia('(pointer:fine)').matches){
        const tiltTargets=Array.from(document.querySelectorAll<HTMLElement>('.project-visual,.mark-card,.social-poster,.brand-board>div'));
        const cleanups=tiltTargets.map((target)=>{
          const move=(event:PointerEvent)=>{
            const rect=target.getBoundingClientRect();
            const x=(event.clientX-rect.left)/rect.width-.5;
            const y=(event.clientY-rect.top)/rect.height-.5;
            gsap.to(target,{rotateY:x*9,rotateX:-y*8,transformPerspective:900,transformOrigin:'center',duration:.45,ease:'power2.out',overwrite:true});
            target.style.setProperty('--shine-x',`${(x+.5)*100}%`);
            target.style.setProperty('--shine-y',`${(y+.5)*100}%`);
          };
          const leave=()=>gsap.to(target,{rotateX:0,rotateY:0,duration:.7,ease:'elastic.out(1,.55)',overwrite:true});
          target.addEventListener('pointermove',move);
          target.addEventListener('pointerleave',leave);
          return ()=>{target.removeEventListener('pointermove',move);target.removeEventListener('pointerleave',leave);};
        });
        (window as Window & {__portfolioTiltCleanup?:()=>void}).__portfolioTiltCleanup=()=>cleanups.forEach(fn=>fn());
      }
      const pointerMove=(event:PointerEvent)=>{
        document.documentElement.style.setProperty('--cursor-x',event.clientX+'px');
        document.documentElement.style.setProperty('--cursor-y',event.clientY+'px');
      };
      window.addEventListener('pointermove',pointerMove,{passive:true});
      (window as Window & {__portfolioPointerCleanup?:()=>void}).__portfolioPointerCleanup=()=>window.removeEventListener('pointermove',pointerMove);
    }
    document.querySelectorAll<HTMLElement>('.chapter').forEach((el)=>{
      const id=el.id;
      const reveal=el.querySelectorAll('.chapter-head,.hero-main,.chapter-sub,.brand-intro,.work-lead,.social-intro,.packaging-grid,.street-head,.contact-main');
      const trigger=ScrollTrigger.create({
        trigger:el,start:'top 78%',once:true,
        onEnter:()=>{
          el.classList.add('seen');
          if(id)setActive(id);
          if(!reduced && reveal.length)gsap.fromTo(reveal,{autoAlpha:0,y:34},{autoAlpha:1,y:0,duration:1.05,stagger:0.09,ease:'power3.out',clearProps:'transform'});
        },
        onEnterBack:()=>{if(id)setActive(id);}
      });
      triggers.push(trigger);
    });
    const progress=document.querySelector('.reading-line span') as HTMLElement | null;
    const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;const amount=max>0?window.scrollY/max:0;if(progress)progress.style.transform=`scaleX(${amount})`;};
    window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
    return()=>{window.clearTimeout(introTimer);window.clearInterval(timer);window.removeEventListener('scroll',updateProgress);triggers.forEach(t=>t.kill());(window as Window & {__portfolioTiltCleanup?:()=>void}).__portfolioTiltCleanup?.();(window as Window & {__portfolioPointerCleanup?:()=>void}).__portfolioPointerCleanup?.();lenis?.destroy();if(raf)gsap.ticker.remove(raf);};
  },[]);
  const go=(id:string)=>{setMenuOpen(false);document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});};
  const startDrag=(e:React.PointerEvent<HTMLDivElement>)=>{const el=e.currentTarget;drag.current={down:true,x:e.clientX,left:el.scrollLeft};el.classList.add('dragging');el.setPointerCapture(e.pointerId);};
  const moveDrag=(e:React.PointerEvent<HTMLDivElement>)=>{if(!drag.current.down)return;e.currentTarget.scrollLeft=drag.current.left-(e.clientX-drag.current.x);};
  const endDrag=(e:React.PointerEvent<HTMLDivElement>)=>{drag.current.down=false;e.currentTarget.classList.remove('dragging');};
  const scrollMark=(dir:number)=>{const el=markGallery.current;if(el)el.scrollBy({left:dir*el.clientWidth*.72,behavior:'smooth'});};

  return <main>
    {introLoading&&<div className="cinematic-loader" aria-hidden="true"><div className="loader-mark">CS<span>®</span></div><div className="loader-bottom"><span>CHAUHAN SMIT / DIGITAL PORTFOLIO</span><span>LOADING EXPERIENCE</span></div><div className="loader-line"><i/></div></div>}
    <a className="skip" href="#about">SKIP TO CONTENT</a>
    <div className="reading-line" aria-hidden="true"><span/></div>
    <header className="topbar"><button className="brand" onClick={()=>go('intro')}>CS<span>®</span></button><span className="availability"><i/> OPEN TO INTERNSHIPS & OPPORTUNITIES</span><div className="top-actions"><time>{clock||'--:--'} IST</time><button onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen?'CLOSE −':'MENU +'}</button></div></header>
    <nav className={'overlay-menu '+(menuOpen?'open':'')} aria-hidden={!menuOpen}><div className="menu-label"><span>CONTENTS / 2026</span><span>CHOOSE A CHAPTER</span></div>{chapters.map(([id,n,label])=><button key={id} onClick={()=>go(id)}><small>{n}</small>{label}<span>↗</span></button>)}<p>CHAUHAN SMIT — PORTFOLIO</p></nav>
    <aside className="chapter-nav" aria-label="Portfolio chapters">{chapters.map(([id,n])=><button key={id} onClick={()=>go(id)} className={active===id?'active':''} aria-label={'Go to chapter '+n}><span>{n}</span></button>)}</aside>

    <section className="hero chapter" id="intro">
      <div className="hero-top"><span>PORTFOLIO / 2026—27</span><span>20.95° N — 73.00° E</span></div>
      <div className="hero-main"><p className="overline">WEB DEVELOPER · CREATIVE BUILDER · INDIA</p><h1>CHAUHAN<br/><em>SMIT.</em></h1><div className="hero-intro"><p>I build digital experiences where thoughtful design meets purposeful code. Curious by nature, always learning, always making.</p><span>SCROLL TO ENTER<br/>THE WORK ↓</span></div></div>
      <div className="hero-art" aria-hidden="true"><div className="hero-disc"/><div className="hero-ring"/><span>CS<br/>®</span></div>
      <div className="hero-bottom"><span>INDEPENDENT DEVELOPER / BARDOLI, INDIA</span><span>CHAPTER 01 / 08</span></div>
    </section>

    <section className="intro-note" id="about"><div className="section-kicker"><span>01 / A LITTLE ABOUT ME</span><span>THE PERSON BEHIND THE PIXELS</span></div><div className="intro-grid"><h2>Curious mind.<br/><em>Practical maker.</em></h2><div><p className="intro-lead">I’m a Diploma in Information Technology student focused on web development and building useful products for the web.</p><p>I enjoy working across frontend interfaces, product ideas and the technical details that bring them together. I’m currently looking for internship opportunities where I can learn, contribute and grow through real-world work.</p><div className="facts"><div><small>BASED IN</small><b>Bardoli, Gujarat, India</b></div><div><small>FOCUS</small><b>Web & Full-stack Development</b></div><div><small>EDUCATION</small><b>Diploma in IT · N. G. Patel Polytechnic</b></div></div></div></div><div className="skills"><span>TOOLS I WORK WITH</span><p>JavaScript · React · Next.js · HTML · CSS · Python · Java · SQL · Git · Tailwind CSS</p></div><div className="capability-grid"><article><small>01 / FRONTEND</small><h3>Interfaces & experiences</h3><p>HTML, CSS, JavaScript, React and Next.js — building responsive layouts and clear user journeys.</p></article><article><small>02 / PROGRAMMING</small><h3>Logic & data</h3><p>Python, Java, C and SQL — developing core programming skills and working with structured data.</p></article><article><small>03 / WORKFLOW</small><h3>Tools & delivery</h3><p>Git, Docker, VS Code, Cursor, Antigravity, Linux and Vercel — from local development to deployment.</p></article></div></section>

    <div className="motion-marquee" aria-label="Design and development"><div className="motion-marquee-track"><span>DESIGN WITH INTENT ✳ BUILD WITH PURPOSE ✳ MAKE THE WEB FEEL ALIVE ✳ </span><span aria-hidden="true">DESIGN WITH INTENT ✳ BUILD WITH PURPOSE ✳ MAKE THE WEB FEEL ALIVE ✳ </span></div></div>\n\n    <section className="chapter logos" id="logos"><div className="chapter-head"><div><span>CHAPTER 02 / 08</span><span>PORTFOLIO OF CHAUHAN SMIT</span></div><span>IDENTITY / TYPE / FORM</span></div><h2>LOGOS <em>& MARKS</em></h2><div className="chapter-sub"><p>Small marks. Clear ideas.<br/>A visual playground for identity and form.</p><span>PERSONAL STUDIES ✳ 2026</span></div><div className="mark-grid">{marks.map((m,i)=><article key={m[0]} className={'mark-card mark-'+i}><div className="mark-art"><strong>{m[0]}</strong><span>CS / VISUAL STUDY</span></div><div className="mark-caption"><span>{m[1]}</span><b>{m[2]}</b></div></article>)}</div></section>

    <section className="chapter branding" id="branding"><div className="chapter-head"><div><span>CHAPTER 03 / 08</span><span>PORTFOLIO OF CHAUHAN SMIT</span></div><span>VISUAL IDENTITY / CONCEPT STUDIES</span></div><div className="brand-intro"><span className="overline">A VISUAL LANGUAGE OF MY OWN</span><h2>Less noise.<br/><em>More meaning.</em></h2><p>Exploring how typography, colour, shape and consistency can turn a simple idea into a recognisable visual world.</p></div><div className="brand-board"><div className="brand-primary"><span>01 / PRIMARY MARK</span><strong>CS<span>®</span></strong><small>CHAUHAN SMIT — DIGITAL CRAFT</small></div><div className="brand-secondary"><span>02 / TYPE & TONE</span><strong>MAKE<br/>IT <em>MATTER.</em></strong><small>CLARITY / CURIOSITY / CRAFT</small></div><div className="brand-palette"><span>03 / COLOUR SYSTEM</span><div><i/><i/><i/><i/><i/></div><small>CHARCOAL · SAGE · PAPER · INK · STONE</small></div></div><p className="concept-note">INDEPENDENT VISUAL EXPLORATION — NOT CLIENT COMMISSIONS</p></section>

    <section className="chapter web-work" id="work"><div className="chapter-head"><div><span>CHAPTER 04 / 08</span><span>PORTFOLIO OF CHAUHAN SMIT</span></div><span>WEB DESIGN & DEVELOPMENT</span></div><h2>Built for the<br/><em>real world.</em></h2><div className="work-lead"><p>Projects shaped by curiosity, experimentation and a love for making the web work better.</p><span>03 BUILDS ✳ NEXT.JS / REACT / WEB</span></div><div className="project-gallery" ref={gallery} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>{projects.map(p=><ProjectSlide key={p.n} p={p}/>)}</div><div className="gallery-footer"><span>DRAG ↔ TO EXPLORE PROJECTS</span><span>01 — 03</span><span>SWIPE / DRAG →</span></div></section>

    <section className="chapter social" id="social"><div className="chapter-head"><div><span>CHAPTER 05 / 08</span><span>PORTFOLIO OF CHAUHAN SMIT</span></div><span>SOCIAL / GRAPHIC EXPERIMENTS</span></div><h2>Made to<br/><em>be noticed.</em></h2><div className="social-intro"><p>Visual experiments in composition, type and digital storytelling. A space to keep exploring beyond interface design.</p><span>VISUAL STUDIES / 2026</span></div><div className="social-board"><article className="social-poster poster-a"><small>TYPE STUDY / 001</small><strong>MAKE<br/>IT<br/><em>MATTER.</em></strong><span>CHAUHAN SMIT / VISUAL NOTES</span></article><article className="social-poster poster-b"><small>COMPOSITION / 002</small><div className="poster-shape"/><strong>LESS<br/>BUT<br/>BETTER.</strong><span>FORM · SPACE · BALANCE</span></article><article className="social-poster poster-c"><small>COLOUR / 003</small><div className="poster-orb"/><strong>THINK<br/>IN <em>COLOUR.</em></strong><span>MOOD · TONE · ENERGY</span></article></div><p className="concept-note">PERSONAL STUDIES — NOT CLIENT CAMPAIGNS</p></section>

    <section className="chapter packaging" id="packaging"><div className="chapter-head"><div><span>CHAPTER 06 / 08</span><span>PORTFOLIO OF CHAUHAN SMIT</span></div><span>PACKAGING / OBJECT STUDY</span></div><div className="packaging-grid"><div><span className="overline">FROM SCREEN TO SHELF</span><h2>Ideas you<br/>can <em>hold.</em></h2><p>A packaging concept study exploring how a digital identity can translate into a physical object through form, material and detail.</p><div className="pack-details"><span>01 / STRUCTURE</span><span>02 / MATERIAL</span><span>03 / PRESENTATION</span></div></div><div className="package-stage"><div className="package-shadow"/><div className="jar"><div className="jar-cap"/><div className="jar-label"><small>CS / STUDIO STUDY</small><strong>FORM<br/><em>FOLLOWS</em><br/>FEELING</strong><span>OBJECT NO. 001</span></div></div><div className="package-side">CONCEPT<br/>01</div></div></div><p className="concept-note">CONCEPT EXPLORATION / NOT A COMMERCIAL PRODUCT</p></section>

    <section className="chapter streetwear" id="streetwear"><div className="chapter-head"><div><span>CHAPTER 07 / 08</span><span>PORTFOLIO OF CHAUHAN SMIT</span></div><span>STREETWEAR / GRAPHIC STUDY</span></div><div className="street-head"><div><span className="overline">GRAPHICS IN MOTION</span><h2>Wear the<br/><em>idea.</em></h2><p>A series of experimental graphic directions built around bold type, strong contrast and expressive placement.</p></div><div className="shirt-stage"><div className="shirt-halo"/><div className={'tee tee-'+shirt}><div className="tee-neck"/><strong>{['MAKE<br/>NOISE','STAY<br/>CURIOUS','CREATE<br/>MORE','MOVE<br/>FORWARD'][shirt]}</strong><small>CS / STUDIO</small></div><span className="shirt-label">TEE STUDY / 0{shirt+1}</span></div></div><div className="shirt-controls"><button onClick={()=>setShirt((shirt+3)%4)} aria-label="Previous t-shirt design">←</button><span>0{shirt+1} / 04 · {shirts[shirt]}</span><button onClick={()=>setShirt((shirt+1)%4)} aria-label="Next t-shirt design">→</button></div><p className="concept-note">HOMEMADE GRAPHIC CONCEPTS / NOT MERCHANDISE</p></section>

    <footer className="chapter contact" id="contact"><div className="chapter-head"><div><span>CHAPTER 08 / 08</span><span>PORTFOLIO OF CHAUHAN SMIT</span></div><span>HAVE A PROJECT OR OPPORTUNITY?</span></div><div className="contact-main"><span className="overline">LET'S BUILD SOMETHING USEFUL</span><h2>LET'S<br/><em>CONNECT.</em></h2><a href="https://www.linkedin.com/in/smit-chauhan-812929428" target="_blank" rel="noreferrer" className="contact-cta">CONNECT ON LINKEDIN <span>↗</span></a></div><div className="contact-strip"><span><i/> OPEN TO INTERNSHIPS & COLLABORATIONS</span><span>BARDOLI, INDIA · AVAILABLE TO WORK ACROSS INDIA</span></div><div className="footer-links"><a href="https://www.linkedin.com/in/smit-chauhan-812929428" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/smit2951k" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://multi-threat.vercel.app" target="_blank" rel="noreferrer">FEATURED PROJECT ↗</a><span>DESIGNED & BUILT BY CHAUHAN SMIT</span><button onClick={()=>go('intro')}>BACK TO TOP ↑</button></div></footer>
  </main>;
}