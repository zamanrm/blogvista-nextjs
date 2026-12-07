"use client";

import { useState } from "react";
import { BlogExplorer } from "@/components/blog-explorer";
import { NewsletterForm } from "@/components/newsletter-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <SiteHeader onSearch={setSearchQuery} />
      <main>
        <section
          className="mx-auto mt-3 grid w-full max-w-[1240px] grid-cols-1 overflow-hidden rounded-[14px] bg-[#eff3fb] px-[17px] sm:px-7 md:mt-6 md:min-h-[370px] md:grid-cols-[1fr_1.02fr] md:rounded-[18px] lg:px-[38px]"
          id="home"
        >
          <div className="relative z-10 px-1 pt-7 md:px-2 md:py-10 lg:pl-[30px] lg:pt-[46px]" id="about">
            <span className="inline-flex items-center gap-[7px] rounded-full border border-[#e4e9f4] bg-white px-3 py-2 text-[9px] font-bold tracking-[.15px] text-[#576c8e] sm:text-[10px]">
              <span className="size-1.5 rounded-full bg-[#65ba92]" />
              A little inspiration for your day
            </span>
            <h1 className="mb-2 mt-4 text-[clamp(48px,12vw,68px)] leading-[.98] font-bold tracking-[-3px] text-[#1e2b3c] md:text-[clamp(47px,6vw,72px)] md:tracking-[-4px]">
              Read. Learn.
              <br />
              <span className="text-[#2865dc]">Grow.</span>
            </h1>
            <p className="mb-3 text-[13px] font-semibold text-[#3c4859] sm:text-sm md:text-base">
              Discover something new and broaden your knowledge.
            </p>
            <p className="m-0 max-w-[400px] text-xs leading-[1.7] text-[#707b8b] sm:text-[13px]">
              Thoughtful stories and practical ideas to help you stay curious, find your next spark, and make room for what matters.
            </p>
            <a
              className="mt-5 inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#2865dc] px-[17px] py-[13px] text-xs font-bold text-white transition hover:-translate-y-px hover:bg-[#174fbf] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              href="#blogs"
            >
              Explore blogs
              <svg aria-hidden="true" className="size-4" viewBox="0 0 20 20" fill="none">
                <path d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="mt-4 flex items-center gap-2 text-[10px] text-[#788493] md:mt-6">
              <span className="flex pl-0.5" aria-hidden="true">
                <i className="z-10 -mr-1 inline-flex size-6 items-center justify-center rounded-full border-2 border-[#eff3fb] bg-[#d7e5df] text-[8px] font-bold not-italic text-[#557868]">R</i>
                <i className="z-20 -mr-1 inline-flex size-6 items-center justify-center rounded-full border-2 border-[#eff3fb] bg-[#f0d7c6] text-[8px] font-bold not-italic text-[#9c6245]">A</i>
                <i className="z-30 inline-flex size-6 items-center justify-center rounded-full border-2 border-[#eff3fb] bg-[#d8dff2] text-[8px] font-bold not-italic text-[#5b6d9d]">M</i>
              </span>
              <span>Curiosity looks good on you.</span>
            </div>
          </div>
          <div
            aria-label="A bright, modern studio workspace with glass walls and sunlight"
            className="relative min-h-[240px] overflow-hidden sm:min-h-[280px] md:min-h-[370px]"
            role="img"
          >
            <div className="absolute right-[2%] top-[-12px] h-[300px] w-[85%] rotate-[-17deg] rounded-[50%] border border-[#6f8fcc]/20 md:right-[-25px] md:top-px md:h-[360px] md:w-[480px]" />
            <div className="absolute right-[5%] top-[17px] h-[245px] w-[72%] rotate-[12deg] rounded-[50%] border border-[#6f8fcc]/20 md:right-3 md:top-[33px] md:h-[310px] md:w-[410px]" />
            <div className="absolute bottom-[15px] left-[11%] h-[185px] w-[78%] rotate-[-2deg] overflow-hidden rounded-[48%_48%_20px_20px] border-[7px] border-white/80 bg-cover bg-center shadow-[0_20px_50px_rgba(67,93,143,0.18)] sm:bottom-5 sm:left-[14%] sm:h-[214px] sm:w-[72%] md:left-[12%] md:h-[275px] md:w-[78%] lg:h-[305px]" style={{ backgroundImage: "linear-gradient(90deg, rgba(239,243,251,.08), rgba(239,243,251,0)), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85')" }} />
            <div className="absolute left-[7%] top-[17px] z-10 flex items-center gap-[7px] rounded-full border border-[#dae3f1]/90 bg-white/95 px-2.5 py-[7px] text-[8px] font-bold text-[#596a84] sm:left-[12%] sm:top-[17px] sm:px-3 sm:py-[9px] sm:text-[9px] md:left-[15%] md:top-11">
              <span className="text-[15px] text-[#2865dc]">✳</span>
              Your daily dose of perspective
            </div>
            <div className="absolute right-[3%] top-[62px] z-20 flex rotate-[5deg] items-center rounded-xl border border-[#e2e8f2] bg-white px-2.5 py-[9px] text-[8px] leading-[1.4] font-bold text-[#536176] shadow-[0_12px_25px_rgba(40,61,93,0.12)] sm:right-[6%] sm:top-[62px] sm:px-3.5 sm:py-3 sm:text-[10px] md:right-[5%] md:top-24">
              Ideas worth<br />sharing <span className="ml-2 text-base text-[#2865dc]">↗</span>
            </div>
            <div className="absolute bottom-[22px] left-0 z-20 flex rotate-[-5deg] items-center gap-2 rounded-xl border border-[#e2e8f2] bg-white px-2.5 py-[9px] text-[8px] leading-[1.4] font-bold text-[#536176] shadow-[0_12px_25px_rgba(40,61,93,0.12)] sm:bottom-7 sm:left-[3%] sm:px-3.5 sm:py-3 sm:text-[10px] md:bottom-[42px]">
              <span className="text-[23px] text-[#e99e54]">✦</span>
              <span>Make time<br />to wonder.</span>
            </div>
            <span className="absolute right-[8%] top-[21px] text-[29px] text-[#6893e5] md:right-[11%] md:top-[35px]">✳</span>
            <span className="absolute right-[10%] bottom-11 text-xl text-[#84ae91]">✴</span>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1240px] px-[17px] pb-[55px] pt-[53px] sm:px-7 md:pt-[72px] lg:px-[38px]" id="blogs">
          <div className="mb-6 flex items-start justify-between gap-2 sm:items-end">
            <div>
              <span className="mb-2 block text-[10px] font-bold tracking-[1.2px] text-[#85909e] uppercase">Fresh from the journal</span>
              <h2 className="m-0 text-[25px] leading-tight font-bold tracking-[-1.3px] text-[#202b3a] sm:text-[27px] md:text-[30px]">
                Latest stories<span className="text-[#2865dc]">.</span>
              </h2>
              <p className="mt-2 text-[11px] text-[#77818e] sm:text-xs">A few good reads to take with you.</p>
            </div>
            <span className="mb-1 whitespace-nowrap text-[9px] text-[#788493] sm:text-[10px]">4 stories to get you started</span>
          </div>
          <BlogExplorer searchQuery={searchQuery} />
        </section>

        <section className="mx-auto w-full max-w-[1240px] px-[17px] pb-[62px] sm:px-7 lg:px-[38px]" id="newsletter">
          <div className="flex flex-col gap-[21px] rounded-2xl border border-[#dfe8f7] bg-[#eaf0fb] p-6 sm:p-7 md:flex-row md:items-center md:justify-between md:gap-9 lg:px-[34px]">
            <div className="flex items-start gap-3.5 sm:items-center sm:gap-[17px]">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-white text-[#2865dc] sm:size-[60px]">
                <svg aria-hidden="true" className="size-[31px] sm:size-[39px]" viewBox="0 0 48 48" fill="none">
                  <path d="M6 13.5A3.5 3.5 0 0 1 9.5 10h29a3.5 3.5 0 0 1 3.5 3.5v21a3.5 3.5 0 0 1-3.5 3.5h-29A3.5 3.5 0 0 1 6 34.5v-21Z" fill="currentColor" opacity=".16" />
                  <path d="m8 14 16 12 16-12M8 36l11-11m21 11L29 25" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M35 7v7m-3.5-3.5h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <div>
                <span className="mb-1 block text-[10px] font-bold tracking-[1.2px] text-[#85909e] uppercase">A good thing in your inbox</span>
                <h2 className="m-0 text-[21px] leading-tight font-bold tracking-[-1px] text-[#202b3a] sm:text-[23px]">Stay curious.</h2>
                <p className="mt-1.5 max-w-[350px] text-[10px] leading-[1.5] text-[#737f90] sm:text-[11px]">
                  Get our best reads and fresh ideas, delivered every other week.
                </p>
              </div>
            </div>
            <NewsletterForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
