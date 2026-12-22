import { ArrowDown, ArrowUpRight, Cloud, Code2, Github, HeartHandshake, Mail, Shield, Sparkles } from 'lucide-react'

const services = [
  {
    icon: Code2,
    title: 'Web & app development',
    description: 'Fast, responsive digital products built around real business needs.',
  },
  {
    icon: Cloud,
    title: 'Cloud & hosting',
    description: 'Reliable deployment, integrations, and infrastructure support.',
  },
  {
    icon: Shield,
    title: 'API integration',
    description: 'Secure, maintainable connections between the tools you rely on.',
  },
]

const projects = [
  {
    number: '01',
    name: 'ibuku',
    type: 'Authoring & publishing studio',
    description: 'A private, local-first studio for novelists to plot multi-strand timelines, build living codexes, annotate with dual-view comments, and typeset manuscripts.',
    technologies: ['TypeScript', 'Local-first', 'Publishing'],
    href: 'https://github.com/mwakidenis1/ibuku',
  },
  {
    number: '02',
    name: 'CCS3301 Systems Programming Assignment',
    type: 'Commercial parking management system',
    description: 'A desktop application simulating commercial parking operations, built with C# and Windows Forms on .NET 8.',
    technologies: ['C#', 'Windows Forms', '.NET 8'],
    href: 'https://github.com/mwakidenis1/CCS3301-Systems-Programming-Assignment',
  },
  {
    number: '03',
    name: 'University Chatbot',
    type: 'University chatbot · MUST',
    description: 'A university chatbot built for MUST with a JavaScript and Python/Flask stack.',
    technologies: ['JavaScript', 'Python', 'Flask'],
    href: 'https://github.com/mwakidenis1/university-chatbot',
  },
]

const capabilities = ['Full-stack development', 'Cloud systems', 'API integration', 'Digital marketing']

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Mwaki Denis home">
          <span className="brand-mark">M</span>
          <span>MWAKI DENIS<span className="brand-dot">.</span></span>
        </a>
        <nav className="navigation" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#support">Support</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> MWAKI DENIS · AVAILABLE FOR SELECT PROJECTS</p>
            <h1>
              Building digital
              <span className="accent-text"> experiences</span>
              <br />that move you forward.
            </h1>
            <p className="hero-description">
              I&apos;m a full-stack developer and cloud specialist helping people turn ambitious ideas into useful, reliable products.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Start a project <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#projects">Explore my work <ArrowDown size={16} /></a>
            </div>
            <div className="hero-meta">
              <span><span className="meta-line" /> FULL-STACK DEVELOPMENT</span>
              <span><span className="meta-line meta-line-yellow" /> CLOUD &amp; DIGITAL GROWTH</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Development and cloud engineering">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="visual-card">
              <div className="card-topline"><span>PORTFOLIO / 2026</span><span className="live-label">● LIVE</span></div>
              <div className="visual-monogram">M<span>.</span></div>
              <p className="visual-role">DIGITAL BUILDER</p>
              <div className="visual-rule" />
              <div className="visual-bottom"><span>Ideas into impact</span><Sparkles size={16} /></div>
            </div>
            <span className="floating-tag tag-top">01 / DEVELOP</span>
            <span className="floating-tag tag-bottom">02 / DEPLOY</span>
          </div>
        </section>

        <div className="ticker" aria-label="Areas of expertise">
          <div className="ticker-inner">
            {capabilities.map((capability) => <span key={capability}>{capability}<b>✳</b></span>)}
          </div>
        </div>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
            <h2>Technology should make<br />good ideas <span className="accent-text">go further.</span></h2>
          </div>
          <div className="about-content">
            <p className="about-lead">
              I&apos;m a full-stack developer and cloud expert passionate about creating practical, polished digital solutions.
            </p>
            <p className="body-copy">
              From web applications and APIs to cloud infrastructure and digital growth, I bring the pieces together to help businesses work smarter. My approach is simple: clear communication, reliable delivery, and technology that solves the right problem.
            </p>
            <a className="text-link" href="#contact">More about working together <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-wrap">
            <div className="section-heading section-heading-row">
              <div>
                <p className="eyebrow">02 / WHAT I DO</p>
                <h2>Built for your<br /><span className="accent-text">next big move.</span></h2>
              </div>
              <p className="section-intro">From first sketch to launch day, I help bring the right digital solution to life.</p>
            </div>
            <div className="service-grid">
              {services.map(({ icon: Icon, title, description }, index) => (
                <article className="service-card" key={title}>
                  <div className="service-card-top"><span>0{index + 1}</span><Icon size={22} /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href="#contact" aria-label={`Discuss ${title}`}><ArrowUpRight size={18} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">03 / SELECTED WORK</p>
              <h2>Ideas, made <span className="accent-text">real.</span></h2>
            </div>
            <p className="section-intro">A few of the products and concepts I&apos;ve been building.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <a
                className="project-card"
                href={project.href}
                key={project.number}
                rel="noopener noreferrer"
                target="_blank"
                aria-label={`View ${project.name} on GitHub`}
              >
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <p className="eyebrow">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                </div>
                <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={22} /></span>
              </a>
            ))}
          </div>
        </section>

        <section className="funding-section" id="support">
          <div className="section-wrap funding-inner">
            <div className="funding-intro">
              <p className="eyebrow">SUPPORT MY WORK</p>
              <h2>Help good work<br /><span className="accent-text">keep growing.</span></h2>
            </div>
            <div className="funding-card">
              <div className="funding-icons" aria-hidden="true">
                <Github size={24} />
                <HeartHandshake size={23} />
              </div>
              <div className="funding-copy">
                <p className="eyebrow">GITHUB SPONSORS</p>
                <h3>Back independent projects</h3>
                <p>Your sponsorship supports open-source work and helps fund what I build next.</p>
              </div>
              <a
                className="button button-primary funding-button"
                href="https://github.com/sponsors/mwakidenis1"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sponsor Mwaki <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <p className="eyebrow">04 / HAVE A PROJECT IN MIND?</p>
              <h2>Let&apos;s build something<br /><span className="accent-text">that matters.</span></h2>
              <p className="contact-copy">Tell me what you&apos;re working on. I&apos;ll get back to you and we can figure out the next step.</p>
            </div>
            <a className="button button-primary contact-button" href="mailto:myportfolio@gmail.com">
              <Mail size={18} /> Get in touch <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home"><span className="brand-mark">M</span><span>MWAKI DENIS<span className="brand-dot">.</span></span></a>
        <p>Thoughtful technology. Reliable delivery.</p>
        <span>© {new Date().getFullYear()} Mwaki Denis</span>
      </footer>

      <style jsx global>{`
        :root { --background: #0b0c0e; --surface: #111315; --surface-raised: #151719; --text: #ececea; --muted: #a4a6a4; --sky: #9db5c4; --yellow: #c4b887; --border: rgba(255,255,255,.1); color-scheme: dark; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: var(--background); color: var(--text); scroll-behavior: smooth; }
        * { box-sizing: border-box; }
        body { margin: 0; background: var(--background); }
        a { color: inherit; text-decoration: none; }
        .site-header { height: 78px; max-width: 1240px; margin: auto; padding: 0 34px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border); }
        .brand { display: inline-flex; gap: 11px; align-items: center; font-size: 12px; font-weight: 800; letter-spacing: .14em; }
        .brand-mark { width: 31px; height: 31px; display: grid; place-items: center; border: 1px solid var(--sky); color: var(--sky); font-size: 15px; letter-spacing: 0; transform: rotate(45deg); }
        .brand-mark::first-letter { transform: rotate(-45deg); }
        .brand-dot { color: var(--yellow); }
        .navigation { display: flex; gap: 32px; align-items: center; color: #a4a6a4; font-size: 13px; }
        .navigation a:hover, .text-link:hover { color: var(--sky); }
        .navigation .nav-contact { display: inline-flex; align-items: center; gap: 7px; color: var(--text); border: 1px solid #383a3b; padding: 10px 14px; border-radius: 4px; }
        .section-wrap { max-width: 1172px; margin: 0 auto; padding-left: 32px; padding-right: 32px; }
        .hero { min-height: 610px; display: grid; grid-template-columns: 1.08fr .92fr; align-items: center; gap: 40px; padding-top: 70px; padding-bottom: 70px; }
        .eyebrow { color: var(--sky); font-size: 10px; font-weight: 700; letter-spacing: .17em; line-height: 1.5; margin: 0 0 22px; }
        .status-dot { display: inline-block; height: 7px; width: 7px; margin-right: 9px; border-radius: 50%; background: var(--yellow); }
        h1, h2, h3, p { margin-top: 0; }
        h1 { max-width: 710px; margin-bottom: 23px; font-size: clamp(44px, 6vw, 72px); letter-spacing: -.055em; line-height: 1.04; font-weight: 750; }
        .accent-text { color: var(--sky); }
        .hero-description { max-width: 530px; color: #a4abad; font-size: 16px; line-height: 1.8; margin-bottom: 28px; }
        .hero-actions { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
        .button { display: inline-flex; min-height: 48px; align-items: center; justify-content: center; gap: 10px; padding: 0 17px; border-radius: 4px; font-size: 13px; font-weight: 700; transition: transform .2s; }
        .button:hover { transform: translateY(-2px); }
        .button-primary { background: var(--yellow); color: #171714; }
        .text-link { display: inline-flex; gap: 9px; align-items: center; color: #d7dede; font-size: 13px; font-weight: 600; transition: color .2s; }
        .hero-meta { margin-top: 48px; display: flex; gap: 24px; flex-wrap: wrap; color: #737e80; font-size: 9px; font-weight: 700; letter-spacing: .11em; }
        .meta-line { display: inline-block; width: 17px; height: 1px; margin: 0 7px 3px 0; background: var(--sky); }
        .meta-line-yellow { background: var(--yellow); }
        .hero-visual { position: relative; min-height: 420px; display: grid; place-items: center; overflow: hidden; }
        .orbit { position: absolute; width: 340px; height: 340px; border: 1px solid rgba(157,181,196,.18); border-radius: 50%; transform: rotate(-24deg) scaleY(.55); }
        .orbit-two { width: 410px; height: 410px; border-color: rgba(196,184,135,.16); transform: rotate(42deg) scaleY(.48); }
        .visual-card { position: relative; width: min(310px, 80%); min-height: 330px; padding: 22px; border: 1px solid rgba(255,255,255,.13); border-radius: 9px; background: #141618; box-shadow: 0 30px 90px rgba(0,0,0,.4); transform: rotate(3deg); }
        .card-topline, .visual-bottom { display: flex; align-items: center; justify-content: space-between; color: #82918f; font-size: 9px; letter-spacing: .13em; }
        .live-label { color: var(--yellow); font-size: 9px; }
        .visual-monogram { margin: 48px 0 0; color: #e7f2ef; font-size: 118px; font-weight: 800; letter-spacing: -.12em; line-height: .9; }
        .visual-monogram span { color: var(--sky); }
        .visual-role { margin: 18px 0 25px; color: #a4b7b2; font-size: 10px; letter-spacing: .25em; }
        .visual-rule { height: 1px; margin-bottom: 18px; background: #36393a; }
        .visual-bottom { color: #bdc9c6; letter-spacing: .04em; font-size: 11px; }
        .visual-bottom :global(svg) { color: var(--yellow); }
        .floating-tag { position: absolute; z-index: 1; padding: 9px 11px; border: 1px solid rgba(255,255,255,.12); border-radius: 3px; background: #111718; color: #aab4b3; font-size: 9px; letter-spacing: .12em; }
        .tag-top { top: 17%; right: 4%; }
        .tag-bottom { bottom: 17%; left: 3%; color: var(--sky); }
        .ticker { overflow: hidden; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); background: #101214; }
        .ticker-inner { max-width: 1172px; min-height: 69px; margin: auto; padding: 0 32px; display: flex; align-items: center; justify-content: space-between; gap: 20px; }
        .ticker-inner span { color: #a3adac; white-space: nowrap; font-size: 11px; font-weight: 600; letter-spacing: .04em; }
        .ticker-inner b { margin-left: 28px; color: var(--yellow); font-size: 12px; }
        .about-section { display: grid; grid-template-columns: 1fr 1fr; gap: 70px; padding-top: 116px; padding-bottom: 118px; }
        .section-heading .eyebrow { margin-bottom: 19px; }
        h2 { margin-bottom: 0; font-size: clamp(34px, 4vw, 49px); line-height: 1.13; letter-spacing: -.045em; }
        .about-content { padding-top: 34px; }
        .about-lead { color: #e1e9e7; font-size: 20px; line-height: 1.6; }
        .body-copy { max-width: 520px; margin: 0 0 23px; color: #98a2a3; font-size: 14px; line-height: 1.9; }
        .services-section { padding: 105px 0 112px; background: #101214; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        .section-heading-row { display: flex; align-items: end; justify-content: space-between; gap: 30px; margin-bottom: 43px; }
        .section-intro { max-width: 330px; margin: 0 0 6px; color: #98a2a3; font-size: 14px; line-height: 1.8; }
        .service-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .service-card { position: relative; min-height: 230px; padding: 23px; border: 1px solid #292c2d; border-radius: 5px; background: #151719; }
        .service-card-top { display: flex; justify-content: space-between; align-items: center; color: #758181; font-size: 10px; }
        .service-card-top :global(svg), .project-number { color: var(--sky); }
        .service-card h3 { margin: 35px 0 10px; font-size: 18px; letter-spacing: -.02em; }
        .service-card p { max-width: 270px; margin-bottom: 17px; color: #929e9f; font-size: 12px; line-height: 1.7; }
        .service-card > a { display: inline-flex; color: #c1ccca; }
        .projects-section { padding-top: 112px; padding-bottom: 118px; }
        .project-list { border-top: 1px solid #292c2d; }
        .project-card { display: grid; grid-template-columns: 70px 1fr 34px; gap: 20px; align-items: start; padding: 28px 8px; border-bottom: 1px solid #292c2d; transition: background .2s, padding .2s; }
        .project-card:hover { padding-left: 15px; padding-right: 15px; background: rgba(255,255,255,.02); }
        .project-number { padding-top: 4px; font-size: 11px; font-weight: 700; }
        .project-main .eyebrow { margin-bottom: 8px; color: #7e8a8b; font-size: 9px; }
        .project-main h3 { margin: 0 0 7px; font-size: 22px; letter-spacing: -.03em; }
        .project-main > p:not(.eyebrow) { margin: 0 0 14px; color: #929e9f; font-size: 13px; line-height: 1.7; }
        .tag-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .tag-list span { padding: 5px 8px; border: 1px solid #303334; border-radius: 2px; color: #b0b2b0; font-size: 9px; }
        .project-arrow { color: #758181; }
        .funding-section { padding: 82px 0; background: #101214; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        .funding-inner { display: grid; grid-template-columns: .8fr 1.2fr; align-items: center; gap: 45px; }
        .funding-intro h2 { font-size: clamp(30px, 3.5vw, 42px); }
        .funding-card { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 20px; padding: 24px; border: 1px solid #303334; border-radius: 5px; background: #151719; }
        .funding-icons { display: flex; align-items: center; gap: 8px; color: var(--sky); }
        .funding-icons :global(svg:last-child) { color: var(--yellow); }
        .funding-copy .eyebrow { margin-bottom: 10px; color: var(--sky); }
        .funding-copy h3 { margin-bottom: 8px; font-size: 17px; }
        .funding-copy p:last-child { max-width: 380px; margin-bottom: 0; color: #a4a6a4; font-size: 12px; line-height: 1.7; }
        .funding-button { white-space: nowrap; }
        .contact-section { padding: 92px 0; background: #0d0f11; border-top: 1px solid #292c2d; }
        .contact-inner { display: flex; align-items: center; justify-content: space-between; gap: 35px; }
        .contact-inner h2 { margin-bottom: 17px; }
        .contact-copy { max-width: 480px; margin: 0; color: #98a2a3; font-size: 13px; line-height: 1.8; }
        .contact-button { min-width: 175px; }
        .site-footer { max-width: 1172px; min-height: 88px; margin: auto; padding: 20px 32px; display: flex; align-items: center; justify-content: space-between; gap: 20px; color: #778181; font-size: 10px; }
        .site-footer .brand { color: #e2e8e7; font-size: 9px; }
        .site-footer .brand-mark { width: 25px; height: 25px; font-size: 12px; }
        .site-footer p { margin: 0; }
        :global(a:focus-visible) { outline: 2px solid var(--sky); outline-offset: 4px; }
        @media (max-width: 760px) {
          .site-header { height: 68px; padding: 0 20px; }
          .navigation { gap: 15px; font-size: 11px; }
          .navigation > a:not(.nav-contact) { display: none; }
          .section-wrap { padding-left: 22px; padding-right: 22px; }
          .hero { min-height: auto; grid-template-columns: 1fr; gap: 5px; padding-top: 78px; padding-bottom: 40px; }
          h1 { font-size: clamp(43px, 12vw, 64px); }
          .hero-description { font-size: 14px; }
          .hero-meta { margin-top: 34px; gap: 12px; }
          .hero-visual { min-height: 370px; }
          .tag-top { right: 1%; }
          .ticker-inner { padding: 0 22px; justify-content: flex-start; overflow-x: auto; }
          .ticker-inner span { font-size: 10px; }
          .ticker-inner b { margin-left: 16px; }
          .about-section { grid-template-columns: 1fr; gap: 10px; padding-top: 78px; padding-bottom: 82px; }
          .about-content { padding-top: 15px; }
          .about-lead { font-size: 18px; }
          .services-section, .projects-section, .funding-section { padding-top: 78px; padding-bottom: 82px; }
          .section-heading-row { align-items: start; flex-direction: column; gap: 18px; margin-bottom: 30px; }
          .section-intro { margin: 0; }
          .service-grid { grid-template-columns: 1fr; }
          .service-card { min-height: 195px; }
          .funding-inner { grid-template-columns: 1fr; gap: 28px; }
          .funding-card { grid-template-columns: auto 1fr; gap: 16px; padding: 20px; }
          .funding-button { grid-column: 1 / -1; justify-self: start; }
          .project-card { grid-template-columns: 38px 1fr 23px; gap: 10px; padding: 23px 0; }
          .project-main h3 { font-size: 19px; }
          .project-main > p:not(.eyebrow) { font-size: 12px; }
          .contact-section { padding: 72px 0; }
          .contact-inner { align-items: start; flex-direction: column; }
          .site-footer { align-items: flex-start; flex-direction: column; padding: 24px 22px; }
        }
      `}</style>
    </>
  )
}