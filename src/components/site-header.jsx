"use client";

import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Blogs", href: "#blogs" },
  { label: "Categories", href: "#categories" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader({ onSearch }) {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  function submitSearch(event) {
    event.preventDefault();
    onSearch(search.trim());
    document.getElementById("blogs")?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[#212d3b]/[0.07] bg-[#fbfaf7]/95 backdrop-blur-md">
      <div className="relative mx-auto flex h-[72px] w-full max-w-[1240px] items-center justify-between gap-2 px-[17px] sm:h-[82px] sm:gap-4 sm:px-7 lg:gap-7 lg:px-[38px]">
        <a className="inline-flex shrink-0 items-center gap-1.5 text-base leading-none font-extrabold tracking-[-.8px] text-[#233247] sm:gap-2 sm:text-[19px]" href="#home" aria-label="BlogVista home">
          <span className="inline-flex size-[31px] text-[#2865dc] sm:size-[37px]" aria-hidden="true">
            <svg viewBox="0 0 34 34" fill="none">
              <path d="M27.8 4.7c-8.3.8-16.5 6.7-18.5 14.4-.7 2.8.8 5 3.7 4.9C20.8 23.7 27 15.1 27.8 4.7Z" fill="currentColor" />
              <path d="M7 29c3.1-6.1 8.7-11.4 15.8-16.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
              <path d="m6.8 25.3 1.1 3.8 4.1-.1" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>Blog<span className="text-[#2865dc]">Vista</span><small className="mt-1 block text-[7px] font-medium tracking-[.3px] text-[#88919c] sm:text-[8px]">Stories for the curious</small></span>
        </a>

        <nav
          aria-label="Main navigation"
          className={`${menuOpen ? "absolute top-[65px] left-[17px] right-[17px] z-30 flex flex-col items-stretch rounded-xl border border-[#e8e7e2] bg-white p-2.5 shadow-[0_15px_35px_rgba(30,43,60,0.12)] md:static md:z-auto md:flex-row md:border-0 md:bg-transparent md:p-0 md:shadow-none" : "hidden"} flex-1 gap-1 md:flex md:items-center md:justify-center`}
        >
          {links.map((link, index) => (
            <a
              className={`rounded-full px-3 py-2.5 text-[13px] font-semibold transition-colors md:px-[9px] md:py-2.5 md:text-[11px] lg:px-3 ${index === 0 ? "bg-[#eaf0ff] text-[#2865dc]" : "text-[#596372] hover:bg-[#eaf0ff] hover:text-[#2865dc]"}`}
              href={link.href}
              key={link.label}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <form className="flex h-[35px] min-w-0 max-w-[145px] flex-1 items-center rounded-[9px] border border-transparent bg-[#f0f1f3] py-0 pr-[9px] pl-[9px] transition focus-within:border-[#b6cbfb] focus-within:bg-white sm:h-[38px] sm:max-w-[190px] sm:pl-3" role="search" onSubmit={submitSearch}>
          <label className="sr-only" htmlFor="site-search">Search stories</label>
          <input
            className="w-full min-w-0 bg-transparent text-[10px] text-[#1c2633] outline-none placeholder:text-[#9299a3] sm:text-[11px]"
            id="site-search"
            type="search"
            placeholder="Search stories..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              onSearch(event.target.value);
            }}
          />
          <button className="flex shrink-0 cursor-pointer items-center bg-transparent p-0.5 text-[#758091]" type="submit" aria-label="Search stories">
            <svg aria-hidden="true" className="size-4" viewBox="0 0 20 20" fill="none">
              <circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.7" />
              <path d="m13.2 13.2 3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </form>

        <a className="hidden shrink-0 items-center gap-[7px] rounded-lg bg-[#2865dc] px-3.5 py-3 text-[11px] font-bold text-white transition hover:-translate-y-px hover:bg-[#174fbf] md:inline-flex" href="#newsletter">
          Subscribe <span aria-hidden="true">↗</span>
        </a>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="shrink-0 cursor-pointer border-0 bg-transparent p-1.5 text-[#28374a] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span className="my-[5px] block h-0.5 w-[21px] rounded-sm bg-current" />
          <span className="my-[5px] block h-0.5 w-[21px] rounded-sm bg-current" />
        </button>
      </div>
    </header>
  );
}
