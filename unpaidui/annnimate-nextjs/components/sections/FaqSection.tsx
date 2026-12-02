"use client";

import { useRef } from "react";

export function FaqSection() {
  const ref = useRef<HTMLElement>(null);

  return (
    <>
      <section data-theme="dark" className="v3-faq faq relative bg-background text-foreground">
  
<div className="v2-container py-64 lg:py-128">
  <div className="contents">
    <div className="contents">
      <div className="grid grid-cols-12 gap-x-24 gap-y-64">
        <div data-sticky="true" className="col-span-12 lg:col-span-4 lg:col-start-1 lg:sticky lg:top-[var(--v2-sticky-top)] lg:self-start">
          <h2 className="text-h2 max-w-[14ch]" style={{ "visibility": "hidden" }}>
            <span data-rh-word="true" data-rh-explicit="0">
              Questions,
            </span>{" "}
            <span data-rh-word="true" data-rh-explicit="0">
              answered.
            </span>
          </h2>
          <div className="mt-24">
            <p className="text-body max-w-[34ch] text-foreground-muted">
              The ones people ask right before they buy. The full list lives on the FAQ page.
            </p>
          </div>
          <div className="mt-32 hidden lg:flex">
            <a className="text-body-sm font-medium normal-case tracking-normal font-sans group inline-flex min-w-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap outline-none transition-transform duration-(--duration-quick) ease-(--ease-back-out) hover:scale-[0.95] data-[active=true]:scale-[0.95] disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:cursor-default" href="/faq">
              <span className="pointer-events-none flex w-full items-center justify-center transition-colors duration-(--duration-quick) ease-(--ease-expo-out) h-32 px-10 lg:h-40 lg:px-14 bg-brand text-[#141314] group-hover:bg-[color-mix(in_srgb,var(--brand),#000_10%)] group-data-[active=true]:bg-[color-mix(in_srgb,var(--brand),#000_10%)]">
                <span className="relative block overflow-hidden">
                  <span className="block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
                    See all questions
                  </span>
                  <span aria-hidden="true" className="absolute left-0 top-full w-full block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
                    See all questions
                  </span>
                </span>
              </span>
            </a>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-7">
          <div>
            <div className="macc_wrap">
              <div className="macc_stage" data-anm-morphing-accordion="true">
                <svg className="macc_filter_svg" width="0" height="0" aria-hidden="true" focusable="false">
                  <defs>
                    <filter id="macc-goo-_R_qmluiiv4mlb_-0" colorInterpolationFilters="sRGB" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="macc_blur">
                      </feGaussianBlur>
                      <feColorMatrix in="macc_blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="macc_goo">
                      </feColorMatrix>
                    </filter>
                    <filter id="macc-goo-_R_qmluiiv4mlb_-1" colorInterpolationFilters="sRGB" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="macc_blur">
                      </feGaussianBlur>
                      <feColorMatrix in="macc_blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="macc_goo">
                      </feColorMatrix>
                    </filter>
                    <filter id="macc-goo-_R_qmluiiv4mlb_-2" colorInterpolationFilters="sRGB" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="macc_blur">
                      </feGaussianBlur>
                      <feColorMatrix in="macc_blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="macc_goo">
                      </feColorMatrix>
                    </filter>
                    <filter id="macc-goo-_R_qmluiiv4mlb_-3" colorInterpolationFilters="sRGB" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="macc_blur">
                      </feGaussianBlur>
                      <feColorMatrix in="macc_blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="macc_goo">
                      </feColorMatrix>
                    </filter>
                    <filter id="macc-goo-_R_qmluiiv4mlb_-4" colorInterpolationFilters="sRGB" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="macc_blur">
                      </feGaussianBlur>
                      <feColorMatrix in="macc_blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="macc_goo">
                      </feColorMatrix>
                    </filter>
                    <filter id="macc-goo-_R_qmluiiv4mlb_-5" colorInterpolationFilters="sRGB" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="macc_blur">
                      </feGaussianBlur>
                      <feColorMatrix in="macc_blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="macc_goo">
                      </feColorMatrix>
                    </filter>
                    <filter id="macc-goo-_R_qmluiiv4mlb_-6" colorInterpolationFilters="sRGB" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="macc_blur">
                      </feGaussianBlur>
                      <feColorMatrix in="macc_blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="macc_goo">
                      </feColorMatrix>
                    </filter>
                    <filter id="macc-goo-_R_qmluiiv4mlb_-7" colorInterpolationFilters="sRGB" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="macc_blur">
                      </feGaussianBlur>
                      <feColorMatrix in="macc_blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="macc_goo">
                      </feColorMatrix>
                    </filter>
                  </defs>
                </svg>
                <div className="macc_list">
                  <div className="macc_row" data-anm-macc-row="true">
                    <div className="macc_goo" data-anm-macc-goo="true" aria-hidden="true">
                      <div className="macc_goo_trigger">
                      </div>
                      <div className="macc_goo_panel">
                      </div>
                    </div>
                    <button className="macc_trigger" type="button" data-anm-macc-trigger="true" id="ga-trigger-_R_qmluiiv4mlb_-0" aria-controls="ga-panel-_R_qmluiiv4mlb_-0" aria-expanded="false">
                      <span className="macc_index">
                        01
                      </span>
                      <span className="macc_question">
                        Can I use Annnimate in commercial and client work?
                      </span>
                      <svg className="macc_icon" data-anm-macc-icon="true" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M8 1V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      
                      <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    
                  </svg>
                </button>
                <div className="macc_trigger_crisp" aria-hidden="true">
                </div>
                <div className="macc_panel_crisp" aria-hidden="true">
                </div>
                <div className="macc_panel" data-anm-macc-panel="true" id="ga-panel-_R_qmluiiv4mlb_-0" role="region" aria-labelledby="ga-trigger-_R_qmluiiv4mlb_-0" aria-hidden="true">
                  <div className="macc_panel_inner">
                    <p className="macc_answer" data-anm-macc-answer="true">
                      Yes.
                      <a className="underline decoration-foreground/40 underline-offset-2 transition-[text-decoration-color] duration-200 hover:decoration-foreground" href="/pricing">
                        Every Annnimate tier
                      </a>
                      covers unlimited commercial client projects. You and your seats can ship with the components on any work you produce. The only limit is repackaging or reselling the components as a competing library.
                    </p>
                  </div>
                </div>
              </div>
              <div className="macc_row" data-anm-macc-row="true">
                <div className="macc_goo" data-anm-macc-goo="true" aria-hidden="true">
                  <div className="macc_goo_trigger">
                  </div>
                  <div className="macc_goo_panel">
                  </div>
                </div>
                <button className="macc_trigger" type="button" data-anm-macc-trigger="true" id="ga-trigger-_R_qmluiiv4mlb_-1" aria-controls="ga-panel-_R_qmluiiv4mlb_-1" aria-expanded="false">
                  <span className="macc_index">
                    02
                  </span>
                  <span className="macc_question">
                    How does Annnimate Studio pricing work?
                  </span>
                  <svg className="macc_icon" data-anm-macc-icon="true" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 1V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  
                  <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                
              </svg>
            </button>
            <div className="macc_trigger_crisp" aria-hidden="true">
            </div>
            <div className="macc_panel_crisp" aria-hidden="true">
            </div>
            <div className="macc_panel" data-anm-macc-panel="true" id="ga-panel-_R_qmluiiv4mlb_-1" role="region" aria-labelledby="ga-trigger-_R_qmluiiv4mlb_-1" aria-hidden="true">
              <div className="macc_panel_inner">
                <p className="macc_answer" data-anm-macc-answer="true">
                  <a className="underline decoration-foreground/40 underline-offset-2 transition-[text-decoration-color] duration-200 hover:decoration-foreground" href="/pricing">
                    Annnimate Studio
                  </a>
                  covers as many seats as you choose, from 2 to 20, and you can add or remove seats any time. Every seat after the first costs 10% less, up to 40% off. Seats are per-developer, so every team member shipping with the components needs one. More than 20, email us.
                </p>
              </div>
            </div>
          </div>
          <div className="macc_row" data-anm-macc-row="true">
            <div className="macc_goo" data-anm-macc-goo="true" aria-hidden="true">
              <div className="macc_goo_trigger">
              </div>
              <div className="macc_goo_panel">
              </div>
            </div>
            <button className="macc_trigger" type="button" data-anm-macc-trigger="true" id="ga-trigger-_R_qmluiiv4mlb_-2" aria-controls="ga-panel-_R_qmluiiv4mlb_-2" aria-expanded="false">
              <span className="macc_index">
                03
              </span>
              <span className="macc_question">
                What happens to components I shipped if I cancel?
              </span>
              <svg className="macc_icon" data-anm-macc-icon="true" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 1V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              
              <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            
          </svg>
        </button>
        <div className="macc_trigger_crisp" aria-hidden="true">
        </div>
        <div className="macc_panel_crisp" aria-hidden="true">
        </div>
        <div className="macc_panel" data-anm-macc-panel="true" id="ga-panel-_R_qmluiiv4mlb_-2" role="region" aria-labelledby="ga-trigger-_R_qmluiiv4mlb_-2" aria-hidden="true">
          <div className="macc_panel_inner">
            <p className="macc_answer" data-anm-macc-answer="true">
              Annnimate code you already pasted into your projects is yours and keeps working. Cancelling pauses access to the library and to new components, not to anything you already shipped. The components in your codebase do not phone home.
            </p>
          </div>
        </div>
      </div>
      <div className="macc_row" data-anm-macc-row="true">
        <div className="macc_goo" data-anm-macc-goo="true" aria-hidden="true">
          <div className="macc_goo_trigger">
          </div>
          <div className="macc_goo_panel">
          </div>
        </div>
        <button className="macc_trigger" type="button" data-anm-macc-trigger="true" id="ga-trigger-_R_qmluiiv4mlb_-3" aria-controls="ga-panel-_R_qmluiiv4mlb_-3" aria-expanded="false">
          <span className="macc_index">
            04
          </span>
          <span className="macc_question">
            What is Annnimate&#x27;s refund policy?
          </span>
          <svg className="macc_icon" data-anm-macc-icon="true" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 1V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          
          <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        
      </svg>
    </button>
    <div className="macc_trigger_crisp" aria-hidden="true">
    </div>
    <div className="macc_panel_crisp" aria-hidden="true">
    </div>
    <div className="macc_panel" data-anm-macc-panel="true" id="ga-panel-_R_qmluiiv4mlb_-3" role="region" aria-labelledby="ga-trigger-_R_qmluiiv4mlb_-3" aria-hidden="true">
      <div className="macc_panel_inner">
        <p className="macc_answer" data-anm-macc-answer="true">
          Annnimate has a
          <a className="underline decoration-foreground/40 underline-offset-2 transition-[text-decoration-color] duration-200 hover:decoration-foreground" href="/refund">
            14-day money-back guarantee
          </a>
          on your first Library payment. Email us within 14 days and we refund you in full. Renewals are not refunded. The guarantee is for trying Annnimate, so it ends once your account has taken more than 25 components. Landmark Kits and Packs are final sale, because you get the full code the moment you pay.
        </p>
      </div>
    </div>
  </div>
  <div className="macc_row" data-anm-macc-row="true">
    <div className="macc_goo" data-anm-macc-goo="true" aria-hidden="true">
      <div className="macc_goo_trigger">
      </div>
      <div className="macc_goo_panel">
      </div>
    </div>
    <button className="macc_trigger" type="button" data-anm-macc-trigger="true" id="ga-trigger-_R_qmluiiv4mlb_-4" aria-controls="ga-panel-_R_qmluiiv4mlb_-4" aria-expanded="false">
      <span className="macc_index">
        05
      </span>
      <span className="macc_question">
        Does Annnimate work with Next.js App Router and Nuxt?
      </span>
      <svg className="macc_icon" data-anm-macc-icon="true" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 1V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      
      <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    
  </svg>
</button>
<div className="macc_trigger_crisp" aria-hidden="true">
</div>
<div className="macc_panel_crisp" aria-hidden="true">
</div>
<div className="macc_panel" data-anm-macc-panel="true" id="ga-panel-_R_qmluiiv4mlb_-4" role="region" aria-labelledby="ga-trigger-_R_qmluiiv4mlb_-4" aria-hidden="true">
  <div className="macc_panel_inner">
    <p className="macc_answer" data-anm-macc-answer="true">
      Yes. Annnimate&#x27;s React components are Server Component safe and work with the
      <a className="underline decoration-foreground/40 underline-offset-2 transition-[text-decoration-color] duration-200 hover:decoration-foreground" href="/nextjs">
        Next.js App Router
      </a>
      . The Vue components are
      <a className="underline decoration-foreground/40 underline-offset-2 transition-[text-decoration-color] duration-200 hover:decoration-foreground" href="/nuxt">
        Nuxt ready
      </a>
      . Every component that runs GSAP uses useGSAP in React and starts in onMounted in Vue, so the GSAP context cleans up on unmount without extra plumbing from you.
    </p>
  </div>
</div>
</div>
<div className="macc_row" data-anm-macc-row="true">
  <div className="macc_goo" data-anm-macc-goo="true" aria-hidden="true">
    <div className="macc_goo_trigger">
    </div>
    <div className="macc_goo_panel">
    </div>
  </div>
  <button className="macc_trigger" type="button" data-anm-macc-trigger="true" id="ga-trigger-_R_qmluiiv4mlb_-5" aria-controls="ga-panel-_R_qmluiiv4mlb_-5" aria-expanded="false">
    <span className="macc_index">
      06
    </span>
    <span className="macc_question">
      Does Annnimate work with my AI agent?
    </span>
    <svg className="macc_icon" data-anm-macc-icon="true" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    
    <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  
</svg>
</button>
<div className="macc_trigger_crisp" aria-hidden="true">
</div>
<div className="macc_panel_crisp" aria-hidden="true">
</div>
<div className="macc_panel" data-anm-macc-panel="true" id="ga-panel-_R_qmluiiv4mlb_-5" role="region" aria-labelledby="ga-trigger-_R_qmluiiv4mlb_-5" aria-hidden="true">
  <div className="macc_panel_inner">
    <p className="macc_answer" data-anm-macc-answer="true">
      Yes. Annnimate has an
      <a className="underline decoration-foreground/40 underline-offset-2 transition-[text-decoration-color] duration-200 hover:decoration-foreground" href="/docs/guides/mcp">
        MCP server
      </a>
      , so Claude Code, Cursor or any MCP client can search the library and pull a component&#x27;s real source straight into your project. Your agent starts from production GSAP code instead of guessing it.
    </p>
  </div>
</div>
</div>
<div className="macc_row" data-anm-macc-row="true">
  <div className="macc_goo" data-anm-macc-goo="true" aria-hidden="true">
    <div className="macc_goo_trigger">
    </div>
    <div className="macc_goo_panel">
    </div>
  </div>
  <button className="macc_trigger" type="button" data-anm-macc-trigger="true" id="ga-trigger-_R_qmluiiv4mlb_-6" aria-controls="ga-panel-_R_qmluiiv4mlb_-6" aria-expanded="false">
    <span className="macc_index">
      07
    </span>
    <span className="macc_question">
      Is there a free version of Annnimate?
    </span>
    <svg className="macc_icon" data-anm-macc-icon="true" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    
    <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  
</svg>
</button>
<div className="macc_trigger_crisp" aria-hidden="true">
</div>
<div className="macc_panel_crisp" aria-hidden="true">
</div>
<div className="macc_panel" data-anm-macc-panel="true" id="ga-panel-_R_qmluiiv4mlb_-6" role="region" aria-labelledby="ga-trigger-_R_qmluiiv4mlb_-6" aria-hidden="true">
  <div className="macc_panel_inner">
    <p className="macc_answer" data-anm-macc-answer="true">
      There is a
      <a className="underline decoration-foreground/40 underline-offset-2 transition-[text-decoration-color] duration-200 hover:decoration-foreground" href="/starter-pack">
        free Starter Pack
      </a>
      of production components in React, Vue and HTML, delivered to your inbox and free to use in any project with no expiration. A new component goes free every week and joins the pack. Every component&#x27;s
      <a className="underline decoration-foreground/40 underline-offset-2 transition-[text-decoration-color] duration-200 hover:decoration-foreground" href="/animations">
        live preview
      </a>
      is also free to explore with no account needed, and the full code library is a paid subscription.
    </p>
  </div>
</div>
</div>
<div className="macc_row" data-anm-macc-row="true">
  <div className="macc_goo" data-anm-macc-goo="true" aria-hidden="true">
    <div className="macc_goo_trigger">
    </div>
    <div className="macc_goo_panel">
    </div>
  </div>
  <button className="macc_trigger" type="button" data-anm-macc-trigger="true" id="ga-trigger-_R_qmluiiv4mlb_-7" aria-controls="ga-panel-_R_qmluiiv4mlb_-7" aria-expanded="false">
    <span className="macc_index">
      08
    </span>
    <span className="macc_question">
      Do Library subscribers get a discount on Landmark Kits?
    </span>
    <svg className="macc_icon" data-anm-macc-icon="true" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    
    <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  
</svg>
</button>
<div className="macc_trigger_crisp" aria-hidden="true">
</div>
<div className="macc_panel_crisp" aria-hidden="true">
</div>
<div className="macc_panel" data-anm-macc-panel="true" id="ga-panel-_R_qmluiiv4mlb_-7" role="region" aria-labelledby="ga-trigger-_R_qmluiiv4mlb_-7" aria-hidden="true">
  <div className="macc_panel_inner">
    <p className="macc_answer" data-anm-macc-answer="true">
      Annnimate Library members get 20% off every
      <a className="underline decoration-foreground/40 underline-offset-2 transition-[text-decoration-color] duration-200 hover:decoration-foreground" href="/kits">
        Landmark Kit purchase
      </a>
      for as long as the subscription is active. Past Kit buyers get 20% off their first year of any Library plan. The two products are separate, but they reward each other.
    </p>
  </div>
</div>
</div>
</div>
</div>
</div>
</div>
<div className="mt-32 flex lg:hidden">
  <a className="text-body-sm font-medium normal-case tracking-normal font-sans group inline-flex min-w-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap outline-none transition-transform duration-(--duration-quick) ease-(--ease-back-out) hover:scale-[0.95] data-[active=true]:scale-[0.95] disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:cursor-default" href="/faq">
    <span className="pointer-events-none flex w-full items-center justify-center transition-colors duration-(--duration-quick) ease-(--ease-expo-out) h-32 px-10 lg:h-40 lg:px-14 bg-brand text-[#141314] group-hover:bg-[color-mix(in_srgb,var(--brand),#000_10%)] group-data-[active=true]:bg-[color-mix(in_srgb,var(--brand),#000_10%)]">
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
          See all questions
        </span>
        <span aria-hidden="true" className="absolute left-0 top-full w-full block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
          See all questions
        </span>
      </span>
    </span>
  </a>
</div>
</div>
</div>
</div>
</div>
</div>
</section>

    </>
  );
}
