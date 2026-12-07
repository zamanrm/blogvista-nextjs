const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Stories", href: "#blogs" },
  { label: "Categories", href: "#categories" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#1c293d] text-white" id="contact">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-2 gap-x-3 gap-y-6 px-[17px] pt-[29px] pb-[23px] sm:gap-x-5 sm:px-7 md:grid-cols-[1.4fr_.8fr_1fr] md:gap-8 md:pt-[35px] lg:px-[38px]">
        <div className="col-span-2 md:col-span-1">
          <a className="inline-flex items-center gap-2 text-lg leading-none font-extrabold tracking-[-.8px] text-white" href="#home" aria-label="BlogVista home">
            <span className="inline-flex size-[37px] text-[#77a7ff]" aria-hidden="true">
              <svg viewBox="0 0 34 34" fill="none">
                <path d="M27.8 4.7c-8.3.8-16.5 6.7-18.5 14.4-.7 2.8.8 5 3.7 4.9C20.8 23.7 27 15.1 27.8 4.7Z" fill="currentColor" />
                <path d="M7 29c3.1-6.1 8.7-11.4 15.8-16.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                <path d="m6.8 25.3 1.1 3.8 4.1-.1" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>Blog<span className="text-[#9cbcff]">Vista</span><small className="mt-1 block text-[8px] font-medium tracking-[.3px] text-[#aab4c3]">Stories for the curious</small></span>
          </a>
          <p className="mt-3.5 text-[11px] leading-[1.7] text-[#aab4c3]">Read a little. Learn a lot.<br />Keep growing.</p>
        </div>
        <div>
          <h2 className="mb-3.5 mt-1 text-[10px] font-bold tracking-[.3px] text-[#dce4f0] sm:text-[11px]">Explore</h2>
          <nav className="grid grid-cols-2 gap-x-4 gap-y-[9px]" aria-label="Footer navigation">
            {footerLinks.map((link) => <a className="text-[10px] text-[#aab4c3] transition hover:text-white" href={link.href} key={link.label}>{link.label}</a>)}
          </nav>
        </div>
        <div>
          <h2 className="mb-3.5 mt-1 text-[10px] font-bold tracking-[.3px] text-[#dce4f0] sm:text-[11px]">Let&apos;s be social</h2>
          <div className="mb-[13px] flex gap-2">
            <a className="inline-flex size-[29px] items-center justify-center rounded-full border border-[#40516a] bg-[#2b3b54] text-[10px] font-bold text-[#dfeaff] transition hover:-translate-y-0.5 hover:bg-[#2865dc]" aria-label="Instagram" href="https://www.instagram.com/" rel="noreferrer" target="_blank">ig</a>
            <a className="inline-flex size-[29px] items-center justify-center rounded-full border border-[#40516a] bg-[#2b3b54] text-[10px] font-bold text-[#dfeaff] transition hover:-translate-y-0.5 hover:bg-[#2865dc]" aria-label="Facebook" href="https://www.facebook.com/" rel="noreferrer" target="_blank">f</a>
            <a className="inline-flex size-[29px] items-center justify-center rounded-full border border-[#40516a] bg-[#2b3b54] text-[10px] font-bold text-[#dfeaff] transition hover:-translate-y-0.5 hover:bg-[#2865dc]" aria-label="LinkedIn" href="https://www.linkedin.com/" rel="noreferrer" target="_blank">in</a>
            <a className="inline-flex size-[29px] items-center justify-center rounded-full border border-[#40516a] bg-[#2b3b54] text-[10px] font-bold text-[#dfeaff] transition hover:-translate-y-0.5 hover:bg-[#2865dc]" aria-label="Email us" href="mailto:hello@blogvista.example">✉</a>
          </div>
          <a className="text-[10px] text-[#aab4c3] transition hover:text-white" href="mailto:hello@blogvista.example">hello@blogvista.example</a>
        </div>
        <div className="col-span-2 mt-0.5 flex flex-col gap-2 border-t border-white/10 pt-[17px] text-[9px] text-[#8794a7] sm:flex-row sm:items-center sm:justify-between md:col-span-3">
          <span>© 2025 BlogVista. Made for curious minds.</span>
          <a className="text-[#b5c2d4] transition hover:text-white" href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
