import { PROFILE, LINKS, PROJECTS, CERTS, ext } from '../content.js';

const G = 'text-[#8FD694]'; // green accent
const DIM = 'text-[#7C8079]';

function Prompt({ cmd }) {
  return (
    <div className="text-[13px] mb-6">
      <span className={G}>yohanes@satpamyolo</span><span className={DIM}>:~$</span> <span className="text-[#E8E6DF]">{cmd}</span>
    </div>
  );
}

function Row({ k, children }) {
  return (
    <div className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[7.5rem_1fr] gap-3 sm:gap-4 py-1.5">
      <span className={DIM}>{k}</span>
      <span>{children}</span>
    </div>
  );
}

function A({ href, children }) {
  return <a href={href} {...ext} className="underline decoration-[#3A3F3A] underline-offset-4 hover:text-[#8FD694] hover:decoration-[#8FD694]">{children}</a>;
}

export default function Terminal() {
  return (
    <div className="min-h-screen bg-[#0E100F] text-[#D9D6CE] font-mono text-[14px] leading-relaxed selection:bg-[#8FD694] selection:text-black">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <nav className="flex justify-between items-center py-5 border-b border-[#232724] text-[13px]">
          <a href="#about" className="text-[#E8E6DF]">~/satpamyolo</a>
          <div className={`flex gap-5 ${DIM}`}>
            <a href="#about" className="hover:text-[#E8E6DF] hidden sm:inline">about</a>
            <a href="#projects" className="hover:text-[#E8E6DF]">projects</a>
            <a href="#certifications" className="hover:text-[#E8E6DF]">certs</a>
            <a href="#contact" className="hover:text-[#E8E6DF]">contact</a>
          </div>
        </nav>

        <header id="about" className="py-20 md:py-28">
          <Prompt cmd="whoami" />
          <h1 className="text-[#F2F0EA] text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]">{PROFILE.name}</h1>
          <p className={`mt-4 ${G}`}>{PROFILE.role}</p>
          <p className="mt-8 max-w-2xl text-[15px] text-[#BDBAB2]">{PROFILE.intro}</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
            <a href="#projects" className={`${G} underline decoration-[#3A3F3A] underline-offset-4 hover:decoration-[#8FD694]`}>[explore projects ↓]</a>
            <A href={LINKS.github}>[github]</A>
            <A href={LINKS.linkedin}>[linkedin]</A>
            <a href={LINKS.email} className="underline decoration-[#3A3F3A] underline-offset-4 hover:text-[#8FD694]">[email]</a>
          </div>
        </header>

        <section id="projects" className="pb-16">
          <Prompt cmd="systemctl list-units --type=project" />
          <div className="space-y-6">
            {PROJECTS.map((p) => (
              <article key={p.id} className="border border-[#232724] rounded-md bg-[#121513]">
                <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b border-[#232724] text-[13px]">
                  <span className="text-[#F2F0EA] font-medium">{p.title.toLowerCase().replace(/\s+/g, '-')}.service</span>
                  <span className={G}>● active (running)</span>
                </div>
                <div className="p-5 md:p-6 space-y-5">
                  <div>
                    <h2 className="text-[#F2F0EA] text-xl md:text-2xl font-medium">{p.title}</h2>
                    <p className={DIM}>{p.tagline}</p>
                  </div>
                  {p.images && (
                    <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr] gap-2">
                      <img src={p.images[0].src} alt={p.images[0].alt} className="col-span-2 md:col-span-1 w-full h-full aspect-[16/10] md:aspect-auto object-cover rounded-sm" loading="lazy" />
                      <img src={p.images[1].src} alt={p.images[1].alt} className="w-full aspect-[4/5] object-cover rounded-sm" loading="lazy" />
                      <img src={p.images[2].src} alt={p.images[2].alt} className="w-full aspect-[4/5] object-cover rounded-sm" loading="lazy" />
                    </div>
                  )}
                  <div className="text-[13px] border-y border-[#232724] py-3">
                    <Row k="role">{p.role}</Row>
                    <Row k="status">{p.status}</Row>
                    {p.stack && <Row k="stack">{p.stack}</Row>}
                    <Row k={p.id === 'wwwts' ? 'url' : 'source'}><A href={p.link.href}>{p.link.label} ↗</A></Row>
                  </div>
                  <p className="text-[#CFCCC4]">{p.summary}</p>
                  {p.flow && (
                    <pre className="text-[12px] text-[#BDBAB2] bg-[#0B0D0C] border border-[#232724] rounded-sm px-4 py-3 whitespace-pre-wrap break-words">{p.flow.join('  →  ')}</pre>
                  )}
                  {p.lead && <p className={DIM}>{p.lead}</p>}
                  <ul className="space-y-2">
                    {p.points.map(([h, b]) => (
                      <li key={h} className="grid grid-cols-[1.5rem_1fr]">
                        <span className={G}>+</span>
                        <span><span className="text-[#F2F0EA]">{h}</span> <span className="text-[#BDBAB2]">{b}</span></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="pb-16">
          <Prompt cmd="ls ~/certifications" />
          <ul className="border border-[#232724] rounded-md divide-y divide-[#232724]">
            {CERTS.map(([n, i]) => (
              <li key={n} className="flex flex-col sm:flex-row sm:justify-between gap-1 px-5 py-3">
                <span className="text-[#E8E6DF]">{n}</span>
                <span className={`${DIM} text-[13px]`}>{i}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="pb-24">
          <Prompt cmd="contact --open" />
          <p className={DIM}>{PROFILE.open}.</p>
          <a href={LINKS.email} className="mt-4 inline-block text-2xl md:text-4xl text-[#F2F0EA] hover:text-[#8FD694] break-all">{PROFILE.email}</a>
          <span className="inline-block w-3 h-7 md:h-9 bg-[#8FD694] ml-2 align-middle animate-pulse" aria-hidden="true" />
        </section>

        <footer className={`py-6 border-t border-[#232724] text-[12px] ${DIM} flex justify-between`}>
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>nginx · docker · ec2</span>
        </footer>
      </div>
    </div>
  );
}
