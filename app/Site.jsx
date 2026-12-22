"use client";

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Menu, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Logo from '../components/Logo.jsx';
import { ScrollStack, ScrollStackItem } from '../components/ScrollStack.jsx';
import Masonry from '../components/Masonry.jsx';
import AccordionGallery from '../components/AccordionGallery.jsx';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { id: '01', title: 'Architectural facades', detail: 'Specialist facade execution that carries architectural intent onto the building envelope.', tag: 'Facade systems' , image: 'photo-1487958449943-2429e8be8625' },
  { id: '02', title: 'Composite & GRPC', detail: 'Composite facade elements and GRPC components with considered profiles, textures and patterns.', tag: 'Composite systems' , image: 'photo-1486406146926-c627a92ad1ab' },
  { id: '03', title: 'Screens & jaali', detail: 'Decorative screens, podium screens and patterned jaali installations for expressive elevations.', tag: 'Architectural screens' , image: 'photo-1511818966892-d7d671e672a2' },
  { id: '04', title: 'FRP fins', detail: 'Installation of fibre-reinforced polymer fins that add rhythm and depth to a facade.', tag: 'Facade detailing' , image: 'photo-1487958449943-2429e8be8625' },
  { id: '05', title: 'ACP & glass cladding', detail: 'Exterior cladding installation for contemporary building elevations and entrance features.', tag: 'Exterior cladding' , image: 'photo-1511818966892-d7d671e672a2' },
  { id: '06', title: 'Canopies & entrances', detail: 'Composite and cantilever canopies, pergolas and entrance structures with a precise finish.', tag: 'Arrival spaces' , image: 'photo-1600585154340-be6161a56a0c' },
  { id: '07', title: 'Precast & wall panels', detail: 'Precast concrete chajjas and wall panel installation across residential construction projects.', tag: 'Construction details' , image: 'photo-1486406146926-c627a92ad1ab' },
];

const projects = [
  { title: 'Lodha  /  Palava', scope: 'Composite GRPC facade fitment', place: 'Palava', category: 'Facade', image: 'photo-1487958449943-2429e8be8625' },
  { title: 'Kohinoor Sapphire  /  1', scope: 'Podium composite screens', place: 'Pune', category: 'Screens', image: 'photo-1511818966892-d7d671e672a2' },
  { title: 'Lodha  /  Anjur', scope: 'Composite architectural screens', place: 'Upper Thane', category: 'Screens', image: 'photo-1486406146926-c627a92ad1ab' },
  { title: 'Kalpataru KL Residency', scope: 'FRP fins', place: 'Hyderabad', category: 'Facade', image: 'photo-1487958449943-2429e8be8625' },
  { title: 'Kalpataru Jade', scope: 'Composite entrance canopy', place: 'Pune', category: 'Canopies', image: 'photo-1600585154340-be6161a56a0c' },
  { title: 'Vascon  /  Amenity School', scope: 'Cantilever canopy', place: 'Pune', category: 'Canopies', image: 'photo-1486406146926-c627a92ad1ab' },
];

const imageUrl = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const localImageUrl = (filename, width = 750) => `/_next/image?url=${encodeURIComponent(`/site images/${filename}`)}&w=${width}&q=75`;

const heroMasonryPhotos = [
  ['0ADEC5E6-B75D-416D-B48B-BB1D02ABEC02.PNG', 'Lit canopy', 'Entrance detail', 600, 1120],
  ['0C30DFFD-2FD7-4E7C-8136-BD353D127CD9.PNG', 'Building envelope', 'Facade elevation', 600, 1280],
  ['157255F6-64EE-4C49-A760-3AB3F0B1D2B2.PNG', 'Facade pattern', 'Window and panel rhythm', 600, 1030],
  ['1993A881-1434-4CEE-AAF0-8CBFF701A636.PNG', 'Tower profile', 'Exterior construction', 600, 1200],
  ['25133DD3-6DB5-430D-8EFD-E465EFD01940.PNG', 'On-site execution', 'Construction in progress', 900, 650],
  ['51D2AA4F-6831-4A74-BFBD-12EA853BE1A6.PNG', 'Decorative screen', 'Jaali detail', 600, 1080],
  ['663E2865-816B-4582-BDB4-B7DF0FD2B4B0.PNG', 'Entrance canopy', 'Residential facade', 850, 1050],
  ['70F7D103-9A7D-416A-854C-90A64950B60F.PNG', 'Screen elevation', 'Exterior detailing', 600, 1120],
  ['7ACD33C6-F873-43E8-A830-9BE5A306198E.PNG', 'Louvre system', 'Architectural screens', 600, 900],
  ['84EF9B44-B881-48D4-9232-D381700D90E3.PNG', 'Interior louvres', 'Screen installation', 1000, 650],
  ['8DE785AE-86DD-4147-A634-3F9FD32BB1F4.PNG', 'Louvre detail', 'Specialist installation', 1000, 650],
  ['8F5C45EC-B66A-49F5-929D-DB6340F91531.PNG', 'Facade study', 'Building exterior', 600, 1040],
  ['9A04A18E-4C4E-44CE-97FA-B2511AFC25BD.PNG', 'Residential elevation', 'Facade installation', 600, 1320],
  ['9A86DB02-7DF7-4C62-8AE9-D51C377E12D9.PNG', 'Tower facade', 'Vertical composition', 600, 1180],
  ['9EE59640-3EB9-451A-A3B5-99A4FDC67265.PNG', 'Facade underside', 'Canopy and cladding', 600, 1230],
  ['A3E489A9-5248-4909-B657-44CF22E4E146.PNG', 'Vertical fins', 'Exterior cladding', 600, 1120],
  ['A71BB01B-E17F-4A26-BD85-8A20E17E2FAA.PNG', 'Residential tower', 'Facade execution', 600, 1320],
  ['AA1ADBFF-55EE-493B-80D3-14CD72B5CA50.PNG', 'Project in progress', 'Construction execution', 600, 1250],
  ['B72E8A6F-F7A5-4E50-A2FE-7FB6F4DA4771.PNG', 'Entrance profile', 'Architectural detailing', 600, 980],
  ['C1930EE4-6481-4DCC-B139-4D9547096451.PNG', 'Tower elevation', 'Exterior installation', 600, 1320],
  ['CFF55852-B023-4D50-BF21-51A46213310E.PNG', 'Modern facade', 'Building envelope', 900, 650],
  ['D41A6308-1E68-46EE-9B33-8FC65A3AEB0A.PNG', 'Facade rhythm', 'Residential exterior', 600, 1300],
  ['DB48FF33-28D3-40C1-BAC0-D4821A6C77A4.PNG', 'Facade profiles', 'Precision detailing', 600, 900],
  ['DF3A44EB-33A1-4B87-8AE8-1EE9767C6399.PNG', 'Patterned screen', 'Architectural screen work', 600, 1160],
  ['E5400FB3-DD46-41EB-B4F8-ECC6ED4ECD50.PNG', 'Screen installation', 'Specialist execution', 600, 1080],
]
const heroMasonryItems = heroMasonryPhotos.map(([file, title, description, width, height], index) => ({
  id: `sky-grow-site-${index + 1}`, img: localImageUrl(file), width, height, title, description,
}));
heroMasonryItems.push(...heroMasonryPhotos.map(([file, title, description, width, height], index) => ({
  id: `sky-grow-site-repeat-${index + 1}`, img: localImageUrl(file), width, height, title, description,
})));

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightTheme, setLightTheme] = useState(false);
  const links = [['Expertise', '#expertise'], ['Selected work', '#work'], ['Our story', '#story'], ['Contact', '#contact']];
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 28);
        // Sample just below the transparent header so the theme follows the
        // section the user is entering, rather than the section ending behind it.
        const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 66;
        const probeY = Math.min(headerHeight + 28, window.innerHeight * 0.18);
        const activeSection = Array.from(document.querySelectorAll('main > section')).find((section) => {
          const rect = section.getBoundingClientRect();
          return rect.top <= probeY && rect.bottom > probeY;
        });
        if (activeSection) setLightTheme(!activeSection.matches('.hero, .expertise, .statement, .contact'));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <header className={`site-header${scrolled ? ' is-scrolled' : ''}${lightTheme ? ' theme-light' : ' theme-dark'}`}>
    <Logo />
    <nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
      {links.map(([label, href]) => <a key={href} onClick={() => setOpen(false)} href={href}>{label}</a>)}
    </nav>
    <a className="header-cta" href="#contact">Start a conversation <ArrowUpRight size={15} /></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
  </header>;
}

function Eyebrow({ children, light = false }) { return <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span />{children}</p>; }

function RevealCharacters({ text, className = '' }) {
  const words = text.split(' ');
  return <span className={className} aria-hidden="true">{words.map((word, wordIndex) => <span className="intro-title-word" key={`${wordIndex}-${word}`}>{Array.from(word).map((character, index) => <span className="intro-title-char" key={`${index}-${character}`}>{character}</span>)}{wordIndex < words.length - 1 ? '\u00a0' : ''}</span>)}</span>;
}

function ProjectCard({ project, index }) {
  return <article className={`project-card project-card-${index + 1}`}>
    <a className="project-image-wrap" href="#contact" aria-label={`Enquire about work like ${project.title}`}>
      <Image src={imageUrl(project.image, 1800)} alt={`Representative fa?ade image for ${project.scope.toLowerCase()}`} fill sizes="(max-width: 760px) 82vw, 75vw" loading="lazy" />
      <span className="image-note">Representative image</span>
      <span className="project-arrow"><ArrowUpRight size={19} /></span>
      <span className="project-meta"><span className="project-title-group"><strong>{project.title}</strong><small>{project.scope}</small></span><span className="project-place">{project.place}</span></span>
    </a>
  </article>;
}
function App() {
  const [filter, setFilter] = useState('All work');
  const [activeService, setActiveService] = useState('01');
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const filtered = useMemo(() => filter === 'All work' ? projects : projects.filter((p) => p.category === filter), [filter]);

  useEffect(() => {
    if (window.innerWidth > 760 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const rows = Array.from(document.querySelectorAll('.scroll-stack-item'));
    const observer = new IntersectionObserver((entries) => {
      const centered = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (centered?.target.dataset.serviceId) setActiveService(centered.target.dataset.serviceId);
    }, { rootMargin: '-36% 0px -42% 0px', threshold: [0, 0.2, 0.45, 0.7] });
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      anchors: { offset: -72, duration: 1.15 },
    });
    const unsubscribeScroll = lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > .eyebrow', { y: 12, opacity: 0, duration: 0.65, ease: 'power2.out', delay: 0.12 });
      gsap.fromTo('.hero-line > span', { clipPath: 'inset(0 50% 0 50%)', scaleX: 0.96, opacity: 0, filter: 'blur(7px)' }, { clipPath: 'inset(0 0% 0 0%)', scaleX: 1, opacity: 1, filter: 'blur(0px)', duration: 1.35, stagger: 0.2, ease: 'power4.out', delay: 0.22 });
      gsap.from('.hero-lead, .hero-actions, .hero-foot', { y: 18, opacity: 0, duration: 0.7, stagger: 0.11, ease: 'power3.out', delay: 0.58 });
      gsap.from('.hero-visual', { clipPath: 'inset(0 0 100% 0)', duration: 1.15, ease: 'power3.inOut', delay: 0.2 });
      gsap.utils.toArray('.story-image img').forEach((image) => gsap.fromTo(image, { yPercent: -4, scale: 1.06 }, { yPercent: 4, scale: 1.12, ease: 'none', scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.65 } }));
      gsap.utils.toArray('main section:not(.hero) h2, main section:not(.hero) h3, main section:not(.hero) p, main section:not(.hero) .service-card-topline, main section:not(.hero) .service-card-foot, main section:not(.hero) .work-toolbar, main section:not(.hero) .contact-details, main section:not(.hero) .contact-form label').forEach((el) => {
        if (el.closest('[data-reveal]') || el.closest('.accordion-panel')) return;
        gsap.fromTo(el, { y: 18, opacity: 0, filter: 'blur(3px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.72, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 91%', once: true } });
      });
      gsap.fromTo('.intro-title-char', { y: '0.65em', opacity: 0, rotateX: -45, filter: 'blur(2px)' }, { y: '0em', opacity: 1, rotateX: 0, filter: 'blur(0px)', duration: 0.72, stagger: 0.018, ease: 'power3.out', scrollTrigger: { trigger: '.intro-body h2', start: 'top 84%', once: true } });
      gsap.utils.toArray('[data-reveal]').forEach((el) => gsap.from(el, { y: 32, opacity: 0, duration: 0.75, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    });
    return () => {
      ctx.revert();
      unsubscribeScroll();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const submit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:skyinteriors306@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return <>
    <Header />
    <main id="home">
      <section className="hero" id="arrival">
        <div className="hero-portal" aria-hidden="true" />
        <div className="hero-copy">
          <Eyebrow>Sky Grow Enterprises  /  Established 2002</Eyebrow>
          <h1><span className="hero-line"><span>Specialist facade</span></span><span className="hero-line"><span><em>execution.</em></span></span></h1>
          <p className="hero-lead">Composite and GRPC systems, architectural screens, fins and specialist construction installation, delivered with care.</p>
          <div className="hero-actions"><a className="button button-dark" href="#work">View selected work <ArrowRight size={16} /></a><a className="text-link" href="#expertise">Explore our expertise <ArrowDownRight size={16} /></a></div>
          <div className="hero-foot"><span>Facades, composite &amp; screens</span><span>Pune  /  Hyderabad  /  Palava  /  Upper Thane</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-masonry-ambience">
            <Masonry items={heroMasonryItems} columnWidth={150} gap={12} radius={12} animateFrom="bottom" hoverEffect="zoom" captions="hover" lightbox={false} draggable={false} columns="auto" stagger={0.05} duration={0.6} bounce={0.15} blurToFocus focusOnHover={false} parallax={0.18} revealOnScroll className="hero-masonry" />
          </div>
          <div className="hero-photo-overlay" />
          <div className="hero-image-caption"><span>COMPOSITE  /  GRPC  /  SCREENS</span><span>Illustrative concept image</span></div>
          <a href="#expertise" className="scroll-cue" aria-label="Scroll to expertise"><ArrowDown size={16} /></a>
        </div>
        <span className="hero-index">01 / 05 - THE ENVELOPE</span>
      </section>

      <section className="intro section-pad" data-reveal>
        <div className="intro-label"><Eyebrow>Who we are</Eyebrow><span className="roman">01 - 04</span></div>
        <div className="intro-body"><h2 aria-label="Every elevation has a point of view. We help bring it to life."><RevealCharacters text="Every elevation has a point of view." />{' '}<em><RevealCharacters text="We help bring it to life." /></em></h2><p>Sky Grow Enterprises is a Pune-based construction company focused on architectural facades, composite systems and specialist installation. Since 2002, our work has connected design intent with careful on-site execution.</p><a className="text-link" href="#story">Discover Sky Grow <ArrowRight size={16} /></a></div>
        <div className="intro-stats"><div><strong>2002</strong><span>Established</span></div><div><strong>15<span>+</span></strong><span>Years of experience*</span></div><div><strong>04</strong><span>Locations in selected work</span></div></div>
        <small className="fine-print">*Professional experience noted in the company profile.</small>
      </section>

      <section id="expertise" className="expertise section-pad aurora-surface">
        <div className="section-heading" data-reveal><div><Eyebrow>What we do</Eyebrow><h2>Specialist work.<br /><em>Considered details.</em></h2></div><p>From the building envelope to the moment of arrival, our services meet the material and execution needs of contemporary construction.</p></div>
        <ScrollStack className="expertise-stack" aria-label="Sky Grow specialist services" pinSection onActiveChange={setActiveService}>
          {services.map((service, index) => <ScrollStackItem key={service.id} data-service-id={service.id} className={activeService === service.id ? 'scroll-stack-item-active' : ''}>
            <div className="service-card-image">
              <Image src={imageUrl(service.image, 1500)} alt={`Illustrative architectural image for ${service.title}`} fill sizes="(max-width: 760px) 100vw, 46vw" loading={index < 2 ? 'eager' : 'lazy'} />
              <span className="service-card-image-note">SKY GROW  /  SPECIALIST EXECUTION</span>
            </div>
            <div className="service-card-copy">
              <div className="service-card-topline"><span>SERVICE {service.id} / 07</span><span>{service.tag}</span></div>
              <div className="service-card-main"><h3>{service.title}</h3><p>{service.detail}</p></div>
              <div className="service-card-foot"><span>Design intent, carried through on site.</span><a href="#contact" aria-label={`Discuss ${service.title}`}><ArrowUpRight size={19} /></a></div>
            </div>
          </ScrollStackItem>)}
        </ScrollStack>
      </section>

      <section id="work" className="work section-pad">
        <div className="section-heading" data-reveal><div><Eyebrow>Selected work</Eyebrow><h2>Made for the<br /><em>architecture.</em></h2></div><p>A selection of project names and work scopes presented in the supplied company profile. Images are representative placeholders, not verified project photographs.</p></div>
        <div className="work-toolbar"><span>{String(filtered.length).padStart(2, '0')} projects</span><div className="filters" aria-label="Filter projects">{['All work', 'Facade', 'Screens', 'Canopies'].map((item) => <button key={item} onClick={() => setFilter(item)} className={filter === item ? 'filter-active' : ''} aria-pressed={filter === item}>{item}</button>)}</div><div className="work-horizontal-hint" aria-hidden="true"><span>Hover to explore</span><span className="work-hint-line" /><ArrowRight size={14} /></div></div>
        <div className="work-gallery"><AccordionGallery items={filtered.map((project) => ({ ...project, image: imageUrl(project.image, 1800) }))} defaultIndex={2} expandRatio={0.52} /></div>
        <p className="work-note"><span />Project photography shown is illustrative. Replace with approved Sky Grow project imagery before publication.</p>
      </section>

      <section id="statement" className="statement aurora-surface" data-reveal>
        <div className="statement-mark"><Logo iconOnly /></div>
        <Eyebrow light>Our approach</Eyebrow>
        <h2>Precision is visible<br />in <em>every detail.</em></h2>
        <div className="statement-bottom"><p>Good execution comes from listening closely, respecting the architectural vision and keeping quality present at every stage.</p><a href="#contact" className="statement-link">Build with us <ArrowUpRight size={16} /></a></div>
        <span className="statement-graphic">S</span>
      </section>

      <section id="story" className="story section-pad">
        <div className="story-image" data-reveal><Image src={imageUrl('photo-1600607687939-ce8a6c25118c', 1300)} alt="Illustrative modern building exterior in warm natural light" fill sizes="(max-width: 760px) 88vw, 40vw" loading="lazy" /><span className="image-note">Representative image</span></div>
        <div className="story-content" data-reveal><Eyebrow>Built on experience</Eyebrow><h2>A steady hand<br />behind <em>the detail.</em></h2><p>Established in 2002, Sky Grow Enterprises has built its practice around facade installations and specialist construction work. Our aim is straightforward: understand the requirement, coordinate with the project team and deliver with care.</p><p>CEO Pooja Deshmukh brings over 15 years of civil and construction industry experience. Her background includes an M.Com and a Diploma in Interior Designing.</p><div className="story-sign"><span className="sign-line" /><span><strong>Pooja Deshmukh</strong><small>Chief Executive Officer</small></span></div></div>
      </section>

      <section className="values section-pad">
        <div className="values-heading"><Eyebrow>How we work</Eyebrow><h2>Clear intent.<br /><em>Careful execution.</em></h2></div>
        <div className="values-grid"><article><span>01</span><h3>Quality in the work</h3><p>Careful attention to finish and the requirements of each project.</p></article><article><span>02</span><h3>Precision on site</h3><p>Respecting the details that shape the building's final expression.</p></article><article><span>03</span><h3>Built through trust</h3><p>Working collaboratively with clients, architects and project teams.</p></article><article><span>04</span><h3>Progress with purpose</h3><p>Taking on new materials and opportunities with a practical mindset.</p></article></div>
      </section>

      <section className="contact aurora-surface" id="contact">
        <div className="contact-copy"><Eyebrow light>Start a conversation</Eyebrow><h2>Let's shape<br />what comes <em>next.</em></h2><p>Have a facade or construction project in mind? Tell us a little about it and we'll get back to you.</p><div className="contact-details"><a href="mailto:skyinteriors306@gmail.com">skyinteriors306@gmail.com <ArrowUpRight size={15} /></a><span>Pune, Maharashtra, India</span></div></div>
        <form className="contact-form" onSubmit={submit}>
          <label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" autoComplete="name" /></label>
          <label>Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" autoComplete="email" /></label>
          <label>Tell us about the project<textarea required rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="A few details about your project..." /></label>
          <button className="button button-gold" type="submit">Send enquiry <ArrowUpRight size={16} /></button>
          {sent && <p className="form-feedback"><Check size={15} /> Your email app should open with the enquiry ready to send.</p>}
        </form>
      </section>
    </main>
    <footer className="footer"><Logo light /><span>Architectural facades  /  Construction execution</span><a href="#home">Back to top <ArrowUpRight size={14} /></a><small>(c) {new Date().getFullYear()} Sky Grow Enterprises</small></footer>
  </>;
}

export default App;
