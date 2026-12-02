"use client";

import { useRef } from "react";

export function PricingSection() {
  const ref = useRef<HTMLElement>(null);

  return (
    <>
      <section id="pricing" data-theme="light" className="scroll-mt-96 bg-background text-foreground py-64 lg:py-160">
  <div className="v2-container flex flex-col gap-48 lg:gap-64">
    <div className="flex flex-wrap items-end justify-between gap-24">
      <div className="flex flex-col gap-16">
        <h2 className="text-h2 max-w-[20ch] font-medium text-balance" style={{ "visibility": "hidden" }}>
          <span data-rh-word="true" data-rh-explicit="0">
            Every
          </span>{" "}
          <span data-rh-word="true" data-rh-explicit="0">
            component.
          </span>{" "}
          <span data-rh-word="true" data-rh-explicit="0">
            €20
          </span>{" "}
          <span data-rh-word="true" data-rh-explicit="0">
            a
          </span>{" "}
          <span data-rh-word="true" data-rh-explicit="0">
            month.
          </span>
        </h2>
        <div className="flex items-center gap-12 ">
          <ul className="flex">
            <li className="relative size-32 overflow-hidden rounded-full not-first:-ml-12" style={{ "zIndex": "5" }}>
              <img src="/imgs/kyle_avatar.avif" alt="Kyle Craven" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
            </li>
            <li className="relative size-32 overflow-hidden rounded-full not-first:-ml-12" style={{ "zIndex": "4" }}>
              <img src="/imgs/matt_thompson_avatar.avif" alt="Matt Thompson" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
            </li>
            <li className="relative size-32 overflow-hidden rounded-full not-first:-ml-12" style={{ "zIndex": "3" }}>
              <img src="/imgs/jordan_avatar.avif" alt="Jordan Gilroy" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
            </li>
            <li className="relative size-32 overflow-hidden rounded-full not-first:-ml-12" style={{ "zIndex": "2" }}>
              <img src="/imgs/elliott_avatar.avif" alt="Elliott Mangham" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
            </li>
            <li className="relative size-32 overflow-hidden rounded-full not-first:-ml-12" style={{ "zIndex": "1" }}>
              <img src="/imgs/edoardo_avatar.avif" alt="Edoardo Lunardi" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
            </li>
          </ul>
          <p className="text-body-sm text-left text-foreground-muted">
            Join the industry leaders
          </p>
        </div>
      </div>
      <div className="inline-flex flex-col items-center">
        <div className="relative inline-flex border border-foreground/15 p-4" role="radiogroup" aria-label="Toggle yearly pricing">
          <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 opacity-0 bg-foreground" style={{ "zIndex": "1" }}>
          </span>
          <button type="button" role="radio" aria-checked="false" data-flip-id="quarterly" className="relative z-10 px-24 py-12 text-mono-sm transition-colors duration-(--duration-quick) ease-(--ease-expo-out) text-foreground-muted hover:text-foreground">
            Quarterly
          </button>
          <button type="button" role="radio" aria-checked="true" data-flip-id="yearly" className="relative z-10 px-24 py-12 text-mono-sm transition-colors duration-(--duration-quick) ease-(--ease-expo-out) text-background">
            Yearly
          </button>
        </div>
        <div className="grid w-full overflow-hidden transition-[grid-template-rows,opacity] duration-(--duration-snap) ease-(--ease-power3-out)" style={{ "gridTemplateRows": "0fr", "opacity": "0" }} aria-hidden="true">
          <div className="min-h-0">
            <button type="button" tabIndex={-1} className="text-mono-sm mt-12 inline-flex items-center gap-8 text-brand transition-opacity duration-(--duration-fast) ease-(--ease-power3-out) hover:opacity-80">
              <span aria-hidden="true" className="relative inline-flex size-8">
                <span className="absolute inset-0 animate-ping bg-brand opacity-60">
                </span>
                <span className="relative block size-full bg-brand">
                </span>
              </span>
              Save up to 31% with yearly
            </button>
          </div>
        </div>
      </div>
    </div>
    <div className="v3-rail grid grid-cols-1 gap-px border border-foreground/15 bg-foreground/15 [--rail-gap:0px] [--rail-item:85%] max-md:border-0 max-md:bg-transparent max-md:*:border-y max-md:*:border-r max-md:*:border-foreground/15 max-md:[&amp;&gt;:first-child]:border-l md:grid-cols-2 xl:grid-cols-3">
      <article className="relative flex flex-col gap-24 overflow-hidden p-24 lg:p-32 bg-black text-white">
        <div className="relative grid grid-cols-[1fr_auto] items-start gap-x-16 lg:gap-y-24">
          <div className="flex flex-col items-start gap-8">
            <p className="text-body-sm text-white/75">
              Solo
            </p>
            <span className="text-body-sm bg-white/15 px-8 py-4 lg:hidden">
              Most popular
            </span>
          </div>
          <span className="text-body-sm hidden bg-white/15 px-8 py-4 lg:col-start-2 lg:row-start-1 lg:block">
            Most popular
          </span>
          <div aria-hidden="true" className="col-start-2 row-start-1 flex h-[72px] w-[104px] items-center justify-center sm:w-[136px] lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:h-[120px] lg:w-auto [&amp;_g]:fill-transparent [&amp;_g]:text-white">
            <svg viewBox="-127.92304845413264 -106 255.84609690826528 190" className="h-full w-full overflow-visible" strokeLinejoin="miter">
              <g data-box="true" className="fill-background text-foreground">
                <polygon points="-103.92,0.00 0.00,60.00 0.00,56.00 -103.92,-4.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              
              <polygon points="103.92,0.00 0.00,60.00 0.00,56.00 103.92,-4.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            
            <polygon points="0.00,-64.00 103.92,-4.00 0.00,56.00 -103.92,-4.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          
        </g>
        <g data-box="true" className="fill-background text-brand">
          <polygon points="-45.03,-4.00 0.00,22.00 0.00,-30.00 -45.03,-56.00" stroke="currentColor" strokeOpacity="0.75" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        
        <polygon points="45.03,-4.00 0.00,22.00 0.00,-30.00 45.03,-56.00" stroke="currentColor" strokeOpacity="0.88" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      
      <polygon points="0.00,-82.00 45.03,-56.00 0.00,-30.00 -45.03,-56.00" stroke="currentColor" strokeOpacity="1" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    
  </g>
</svg>
</div>
</div>
<div className="relative flex flex-1 flex-col gap-24">
  <div className="flex flex-col gap-8">
    <div className="flex flex-wrap items-baseline justify-between gap-x-16 gap-y-4">
      <div className="text-h2 inline-flex items-baseline font-medium">
        <span>
          €
        </span>
        <span className="flex justify-start items-start overflow-hidden leading-none text-h2 font-medium leading-none" style={{ "height": "0.9em" }}>
          <span data-roller="true" className="flex flex-col justify-start items-center overflow-hidden relative" style={{ "width": "1ch" }}>
            <span className="roller-inner flex flex-col will-change-transform">
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
            </span>
          </span>
          <span data-roller="true" className="flex flex-col justify-start items-center overflow-hidden relative" style={{ "width": "1ch" }}>
            <span className="roller-inner flex flex-col will-change-transform">
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
            </span>
          </span>
        </span>
        <span className="text-body ml-8 font-normal tracking-normal line-through text-white/75">
          €29
        </span>
        <span className="text-body ml-4 font-normal tracking-normal text-white/75">
          /month
        </span>
      </div>
      <span className="grid overflow-hidden text-body-sm basis-full sm:basis-auto text-white/75">
        <span className="[grid-area:1/1] whitespace-nowrap justify-self-start sm:justify-self-end">
          €87 billed quarterly
        </span>
        <span className="[grid-area:1/1] whitespace-nowrap justify-self-start sm:justify-self-end">
          €240 billed yearly
        </span>
      </span>
    </div>
    <span className="grid overflow-hidden text-body-sm text-brand">
      <span className="[grid-area:1/1] whitespace-nowrap justify-self-start">
      </span>
      <span className="[grid-area:1/1] whitespace-nowrap justify-self-start">
        3 months free
      </span>
    </span>
  </div>
  <p className="text-body-sm text-white/85">
    For one developer working solo or on freelance work.
  </p>
  <ul className="flex flex-col gap-8">
    <li className="text-body-sm text-white ">
      All 186 signature components
    </li>
    <li className="text-body-sm text-white ">
      56 shipped in the last 30 days
    </li>
    <li className="text-body-sm text-white opacity-60">
      React, Vue and HTML
    </li>
    <li className="text-body-sm text-white opacity-60">
      MCP server for Cursor and Claude Code
    </li>
    <li className="text-body-sm text-white opacity-60">
      New components as they ship
    </li>
    <li className="text-body-sm text-white opacity-60">
      Documentation and support
    </li>
  </ul>
  <div className="mt-auto flex flex-col gap-12">
    <a className="text-body-sm lg:text-body font-medium normal-case tracking-normal font-sans group inline-flex min-w-0 shrink-0 cursor-pointer items-center whitespace-nowrap outline-none transition-transform duration-(--duration-quick) ease-(--ease-back-out) hover:scale-[0.95] data-[active=true]:scale-[0.95] disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:cursor-default w-full justify-center" href="/checkout?plan=solo&amp;cycle=yearly">
      <span className="pointer-events-none flex w-full items-center justify-center transition-colors duration-(--duration-quick) ease-(--ease-expo-out) h-40 px-14 lg:h-48 lg:px-18 bg-brand text-[#141314] group-hover:bg-[color-mix(in_srgb,var(--brand),#000_10%)] group-data-[active=true]:bg-[color-mix(in_srgb,var(--brand),#000_10%)]">
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
            Get Solo
          </span>
          <span aria-hidden="true" className="absolute left-0 top-full w-full block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
            Get Solo
          </span>
        </span>
      </span>
    </a>
  </div>
</div>
</article>
<article className="relative flex flex-col gap-24 overflow-hidden p-24 lg:p-32 bg-background">
  <div className="relative grid grid-cols-[1fr_auto] items-start gap-x-16 lg:gap-y-24">
    <div className="flex flex-col items-start gap-8">
      <p className="text-body-sm text-foreground-muted">
        Studio, per seat
      </p>
    </div>
    <div aria-hidden="true" className="col-start-2 row-start-1 flex h-[72px] w-[104px] items-center justify-center sm:w-[136px] lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:h-[120px] lg:w-auto ">
      <div className="h-full w-full">
        <svg viewBox="-77.6935750346352 -72 155.3871500692704 112" className="h-full w-full overflow-visible" strokeLinejoin="miter">
          <g data-box="true" className="fill-background text-brand" style={{ "opacity": "1" }}>
            <polygon points="-53.69,0.00 -25.98,16.00 -25.98,-16.00 -53.69,-32.00" stroke="currentColor" strokeOpacity="0.75" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          
          <polygon points="1.73,0.00 -25.98,16.00 -25.98,-16.00 1.73,-32.00" stroke="currentColor" strokeOpacity="0.88" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        
        <polygon points="-25.98,-48.00 1.73,-32.00 -25.98,-16.00 -53.69,-32.00" stroke="currentColor" strokeOpacity="1" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      
    </g>
    <g data-box="true" className="fill-background text-foreground" style={{ "opacity": "1" }}>
      <polygon points="-1.73,0.00 25.98,16.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    
    <polygon points="53.69,0.00 25.98,16.00 25.98,-16.00 53.69,-32.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
  
  <polygon points="25.98,-48.00 53.69,-32.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="-1.73,0.00 25.98,16.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="53.69,0.00 25.98,16.00 25.98,-16.00 53.69,-32.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="25.98,-48.00 53.69,-32.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="-1.73,0.00 25.98,16.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="53.69,0.00 25.98,16.00 25.98,-16.00 53.69,-32.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="25.98,-48.00 53.69,-32.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="-1.73,0.00 25.98,16.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="53.69,0.00 25.98,16.00 25.98,-16.00 53.69,-32.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="25.98,-48.00 53.69,-32.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="-1.73,0.00 25.98,16.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="53.69,0.00 25.98,16.00 25.98,-16.00 53.69,-32.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="25.98,-48.00 53.69,-32.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="-1.73,0.00 25.98,16.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="53.69,0.00 25.98,16.00 25.98,-16.00 53.69,-32.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="25.98,-48.00 53.69,-32.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="-1.73,0.00 25.98,16.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="53.69,0.00 25.98,16.00 25.98,-16.00 53.69,-32.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="25.98,-48.00 53.69,-32.00 25.98,-16.00 -1.73,-32.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
</svg>
</div>
</div>
</div>
<div className="relative flex flex-1 flex-col gap-24">
  <div className="flex flex-col gap-12">
    <div className="flex flex-wrap items-baseline justify-between gap-x-16 gap-y-4">
      <div className="text-h2 inline-flex items-baseline font-medium">
        <span>
          €
        </span>
        <span className="flex justify-start items-start overflow-hidden leading-none text-h2 font-medium leading-none" style={{ "height": "0.9em" }}>
          <span data-roller="true" className="flex flex-col justify-start items-center overflow-hidden relative" style={{ "width": "1ch" }}>
            <span className="roller-inner flex flex-col will-change-transform">
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
            </span>
          </span>
          <span data-roller="true" className="flex flex-col justify-start items-center overflow-hidden relative" style={{ "width": "1ch" }}>
            <span className="roller-inner flex flex-col will-change-transform">
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                0
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                1
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                2
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                3
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                4
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                5
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                6
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                7
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                8
              </span>
              <span className="flex justify-center items-center leading-none" style={{ "height": "1em", "fontVariantNumeric": "tabular-nums" }}>
                9
              </span>
            </span>
          </span>
        </span>
        <span className="text-body ml-8 font-normal tracking-normal line-through text-foreground-muted">
          €52
        </span>
        <span className="text-body ml-4 font-normal tracking-normal text-foreground-muted">
          /month
        </span>
      </div>
      <span className="grid overflow-hidden text-body-sm basis-full sm:basis-auto text-foreground-muted">
        <span className="[grid-area:1/1] whitespace-nowrap justify-self-start sm:justify-self-end">
          €156 billed quarterly
        </span>
        <span className="[grid-area:1/1] whitespace-nowrap justify-self-start sm:justify-self-end">
          €432 billed yearly
        </span>
      </span>
    </div>
    <span className="grid overflow-hidden text-body-sm text-brand">
      <span className="[grid-area:1/1] whitespace-nowrap justify-self-start">
      </span>
      <span className="[grid-area:1/1] whitespace-nowrap justify-self-start">
        3 months free
      </span>
    </span>
    <div className="flex items-center gap-8" role="group" aria-label="Seats">
      <button type="button" className="relative inline-flex size-32 cursor-pointer items-center justify-center after:absolute after:-inset-6 after:content-[&#x27;&#x27;] transition-[background-color,scale] duration-200 ease-(--ease-expo-out) active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 bg-foreground/5 text-foreground hover:bg-foreground/10" aria-label="Remove a seat" disabled>
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true" className="size-14">
          <path d="M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z" />
        
      </svg>
    </button>
    <span className="text-body min-w-[5.5ch] text-center tabular-nums" aria-live="polite">
      2
      
      seats
    </span>
    <button type="button" className="relative inline-flex size-32 cursor-pointer items-center justify-center after:absolute after:-inset-6 after:content-[&#x27;&#x27;] transition-[background-color,scale] duration-200 ease-(--ease-expo-out) active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 bg-foreground/5 text-foreground hover:bg-foreground/10" aria-label="Add a seat">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true" className="size-14">
        <path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z" />
      
    </svg>
  </button>
</div>
</div>
<p className="text-body-sm text-foreground-muted">
  For a studio or team shipping client work. Every seat after the first costs less.
</p>
<ul className="flex flex-col gap-8">
  <li className="text-body-sm text-foreground ">
    Everything in Solo, for every seat
  </li>
  <li className="text-body-sm text-foreground ">
    10% off every seat after the first, up to 40%
  </li>
  <li className="text-body-sm text-foreground opacity-60">
    Add or remove seats any time
  </li>
  <li className="text-body-sm text-foreground opacity-60">
    MCP server for the whole team
  </li>
  <li className="text-body-sm text-foreground opacity-60">
    Priority support
  </li>
</ul>
<div className="mt-auto flex flex-col gap-12">
  <p className="text-body-sm text-foreground-muted">
    <a href="mailto:support@annnimate.com" className="underline underline-offset-2">
      More than 20 seats? Email us.
    </a>
  </p>
  <a className="text-body-sm lg:text-body font-medium normal-case tracking-normal font-sans group inline-flex min-w-0 shrink-0 cursor-pointer items-center whitespace-nowrap outline-none transition-transform duration-(--duration-quick) ease-(--ease-back-out) hover:scale-[0.95] data-[active=true]:scale-[0.95] disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:cursor-default w-full justify-center" href="/checkout?plan=studio-seats&amp;cycle=yearly&amp;seats=2">
    <span className="pointer-events-none flex w-full items-center justify-center transition-colors duration-(--duration-quick) ease-(--ease-expo-out) h-40 px-14 lg:h-48 lg:px-18 bg-surface text-foreground group-hover:bg-[color-mix(in_srgb,var(--surface),#000_10%)] group-data-[active=true]:bg-[color-mix(in_srgb,var(--surface),#000_10%)]">
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
          Get Studio
        </span>
        <span aria-hidden="true" className="absolute left-0 top-full w-full block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
          Get Studio
        </span>
      </span>
    </span>
  </a>
</div>
</div>
</article>
<div className="flex flex-col gap-px max-md:bg-foreground/15 max-md:bg-clip-padding md:col-span-2 xl:col-span-1">
  <article className="flex flex-1 flex-col gap-16 bg-background p-24 lg:p-32">
    <div className="flex items-start justify-between gap-16">
      <div className="flex flex-col gap-8">
        <p className="text-body-sm text-foreground-muted">
          Reveal Kit
        </p>
        <p className="text-h3 font-medium">
          €149
          <span className="text-body-sm block font-normal tracking-normal text-foreground-muted sm:inline">
            
            One-time payment
          </span>
        </p>
      </div>
      <div aria-hidden="true" className="flex h-[88px] w-[88px] shrink-0 items-center justify-center sm:w-[120px]">
        <svg viewBox="-123.59292143521046 -91.5 247.1858428704209 173" className="h-full w-full overflow-visible" strokeLinejoin="miter">
          <g data-box="true" className="fill-background text-foreground">
            <polygon points="-99.59,-12.50 21.65,57.50 21.65,53.50 -99.59,-16.50" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          
          <polygon points="99.59,12.50 21.65,57.50 21.65,53.50 99.59,8.50" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        
        <polygon points="-21.65,-61.50 99.59,8.50 21.65,53.50 -99.59,-16.50" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      
    </g>
    <g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
      <polygon points="-34.64,-42.00 20.78,-10.00 20.78,-10.00 -34.64,-42.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    
    <polygon points="32.91,-17.00 20.78,-10.00 20.78,-10.00 32.91,-17.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
  
  <polygon points="-22.52,-49.00 32.91,-17.00 20.78,-10.00 -34.64,-42.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="-51.96,-32.00 -17.32,-12.00 -17.32,-12.00 -51.96,-32.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="-8.66,-17.00 -17.32,-12.00 -17.32,-12.00 -8.66,-17.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="-43.30,-37.00 -8.66,-17.00 -17.32,-12.00 -51.96,-32.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="1.73,17.00 32.91,35.00 32.91,35.00 1.73,17.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="76.21,10.00 32.91,35.00 32.91,35.00 76.21,10.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="45.03,-8.00 76.21,10.00 32.91,35.00 1.73,17.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-brand">
  <polygon points="-99.59,-18.50 21.65,51.50 21.65,47.50 -99.59,-22.50" stroke="currentColor" strokeOpacity="0.75" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="99.59,6.50 21.65,51.50 21.65,47.50 99.59,2.50" stroke="currentColor" strokeOpacity="0.88" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="-21.65,-67.50 99.59,2.50 21.65,47.50 -99.59,-22.50" stroke="currentColor" strokeOpacity="1" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
</svg>
</div>
</div>
<div className="flex flex-col gap-12">
  <p className="text-body-sm">
    Preloaders and hero sections, built as one system.
  </p>
  <ul className="flex flex-col gap-8">
    <li className="text-body-sm text-foreground ">
      13 components, built as one system
    </li>
    <li className="text-body-sm text-foreground opacity-60">
      React, Vue and HTML
    </li>
    <li className="text-body-sm text-foreground opacity-60">
      Not part of the Library subscription
    </li>
  </ul>
</div>
<div className="mt-auto">
  <a className="text-body-sm lg:text-body font-medium normal-case tracking-normal font-sans group inline-flex min-w-0 shrink-0 cursor-pointer items-center whitespace-nowrap outline-none transition-transform duration-(--duration-quick) ease-(--ease-back-out) hover:scale-[0.95] data-[active=true]:scale-[0.95] disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:cursor-default w-full justify-center" href="/checkout?kit=reveal">
    <span className="pointer-events-none flex w-full items-center justify-center transition-colors duration-(--duration-quick) ease-(--ease-expo-out) h-40 px-14 lg:h-48 lg:px-18 bg-surface text-foreground group-hover:bg-[color-mix(in_srgb,var(--surface),#000_10%)] group-data-[active=true]:bg-[color-mix(in_srgb,var(--surface),#000_10%)]">
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
          Get the Reveal Kit
        </span>
        <span aria-hidden="true" className="absolute left-0 top-full w-full block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
          Get the Reveal Kit
        </span>
      </span>
    </span>
  </a>
</div>
</article>
<article className="flex flex-1 flex-col gap-16 bg-background p-24 lg:p-32">
  <div className="flex items-start justify-between gap-16">
    <div className="flex flex-col gap-8">
      <p className="text-body-sm text-foreground-muted">
        Menu Kit
      </p>
      <p className="text-h3 font-medium">
        €149
        <span className="text-body-sm block font-normal tracking-normal text-foreground-muted sm:inline">
          
          One-time payment
        </span>
      </p>
    </div>
    <div aria-hidden="true" className="flex h-[88px] w-[88px] shrink-0 items-center justify-center sm:w-[120px]">
      <svg viewBox="-123.59292143521046 -89.5 247.1858428704209 171" className="h-full w-full overflow-visible" strokeLinejoin="miter">
        <g data-box="true" className="fill-background text-foreground">
          <polygon points="-99.59,-12.50 21.65,57.50 21.65,53.50 -99.59,-16.50" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        
        <polygon points="99.59,12.50 21.65,57.50 21.65,53.50 99.59,8.50" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      
      <polygon points="-21.65,-61.50 99.59,8.50 21.65,53.50 -99.59,-16.50" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    
  </g>
  <g data-box="true" className="fill-background text-brand">
    <polygon points="-99.59,-16.50 -96.13,-14.50 -96.13,-18.50 -99.59,-20.50" stroke="currentColor" strokeOpacity="0.75" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
  
  <polygon points="-18.19,-59.50 -96.13,-14.50 -96.13,-18.50 -18.19,-63.50" stroke="currentColor" strokeOpacity="0.88" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="-21.65,-65.50 -18.19,-63.50 -96.13,-18.50 -99.59,-20.50" stroke="currentColor" strokeOpacity="1" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="-36.37,-51.00 -1.73,-31.00 -1.73,-31.00 -36.37,-51.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="10.39,-38.00 -1.73,-31.00 -1.73,-31.00 10.39,-38.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="-24.25,-58.00 10.39,-38.00 -1.73,-31.00 -36.37,-51.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="-58.89,-38.00 -24.25,-18.00 -24.25,-18.00 -58.89,-38.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="-12.12,-25.00 -24.25,-18.00 -24.25,-18.00 -12.12,-25.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="-46.77,-45.00 -12.12,-25.00 -24.25,-18.00 -58.89,-38.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
<g data-box="true" className="fill-background text-foreground" style={{ "opacity": "0" }}>
  <polygon points="-81.41,-25.00 -46.77,-5.00 -46.77,-5.00 -81.41,-25.00" stroke="currentColor" strokeOpacity="0.46" strokeDasharray="2 1.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="-34.64,-12.00 -46.77,-5.00 -46.77,-5.00 -34.64,-12.00" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />

<polygon points="-69.28,-32.00 -34.64,-12.00 -46.77,-5.00 -81.41,-25.00" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1" vectorEffect="non-scaling-stroke" />

</g>
</svg>
</div>
</div>
<div className="flex flex-col gap-12">
  <p className="text-body-sm">
    Site navigation, built as one system.
  </p>
  <ul className="flex flex-col gap-8">
    <li className="text-body-sm text-foreground ">
      10 components, built as one system
    </li>
    <li className="text-body-sm text-foreground opacity-60">
      React, Vue and HTML
    </li>
    <li className="text-body-sm text-foreground opacity-60">
      Not part of the Library subscription
    </li>
  </ul>
</div>
<div className="mt-auto">
  <a className="text-body-sm lg:text-body font-medium normal-case tracking-normal font-sans group inline-flex min-w-0 shrink-0 cursor-pointer items-center whitespace-nowrap outline-none transition-transform duration-(--duration-quick) ease-(--ease-back-out) hover:scale-[0.95] data-[active=true]:scale-[0.95] disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:cursor-default w-full justify-center" href="/checkout?kit=menu">
    <span className="pointer-events-none flex w-full items-center justify-center transition-colors duration-(--duration-quick) ease-(--ease-expo-out) h-40 px-14 lg:h-48 lg:px-18 bg-surface text-foreground group-hover:bg-[color-mix(in_srgb,var(--surface),#000_10%)] group-data-[active=true]:bg-[color-mix(in_srgb,var(--surface),#000_10%)]">
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
          Get the Menu Kit
        </span>
        <span aria-hidden="true" className="absolute left-0 top-full w-full block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
          Get the Menu Kit
        </span>
      </span>
    </span>
  </a>
</div>
</article>
</div>
</div>
</div>
</section>

    </>
  );
}
