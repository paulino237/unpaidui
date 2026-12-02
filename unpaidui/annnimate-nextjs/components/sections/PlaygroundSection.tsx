"use client";

import { useRef } from "react";

export function PlaygroundSection() {
  const ref = useRef<HTMLElement>(null);

  return (
    <>
      <section data-theme="dark" className="bg-background pt-64 pb-64 text-foreground lg:pt-192 lg:pb-96">
  <div className="v2-container">
    <div className="grid grid-cols-12 gap-x-24 gap-y-32 lg:gap-y-24">
      <div className="relative col-span-12 aspect-square bg-background sm:aspect-[16/10] lg:col-span-8 lg:row-span-3 lg:aspect-auto">
        <div className="absolute inset-0">
          <div id="anm-circular-slider" className="relative flex w-full items-center justify-center overflow-hidden bg-[#f3f3f1] h-full select-none cursor-grab active:cursor-grabbing">
            {[
              "https://annnimate-support.b-cdn.net/Showcase/gf-powerade-1790089647/1790089648781_sc_powerade.jpg",
              "https://annnimate-support.b-cdn.net/Showcase/gf-crystal-peak-1790089652/1790089653017_sc_crystal_peak.jpg",
              "https://annnimate-support.b-cdn.net/Showcase/gf-good-fella-1790089649/1790089650440_sc_good_fella.jpg",
              "https://annnimate-support.b-cdn.net/Showcase/gf-forge-1790089650/1790089651595_sc_forge.jpg",
              "https://annnimate-support.b-cdn.net/Showcase/gf-bodyarmor-1790099101/1790099102130_sc_bodyarmor.jpg",
              "https://annnimate-support.b-cdn.net/Showcase/joe-ben-taylor-1792601690/sc_joe_ben_taylor.jpg",
              "https://annnimate-support.b-cdn.net/Showcase/f_JiTpMmQ5/1790755305717_1__hero_2x.jpg",
            ].map((imgUrl, idx) => (
              <div
                key={idx}
                data-cs-card={idx}
                className="absolute w-[210px] sm:w-[240px] aspect-[3/4] rounded-[14px] overflow-hidden shadow-xl will-change-transform"
              >
                <img src={imgUrl} alt="" className="h-full w-full object-cover pointer-events-none" />
              </div>
            ))}
            <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20 flex items-center gap-8">
              <button type="button" id="anm-cs-prev" aria-label="Previous slide" className="inline-flex size-36 cursor-pointer items-center justify-center rounded-full border border-black/25 bg-transparent text-black/75 hover:border-black/60 hover:text-black transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} className="size-14"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button type="button" id="anm-cs-next" aria-label="Next slide" className="inline-flex size-36 cursor-pointer items-center justify-center rounded-full border border-black/25 bg-transparent text-black/75 hover:border-black/60 hover:text-black transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} className="size-14"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-12 flex flex-col gap-12 bg-background lg:col-span-4 lg:p-32">
        <h2 className="text-h3 font-medium" style={{ "visibility": "hidden" }}>
          <span data-rh-word="true" data-rh-explicit="0">
            Try
          </span>{" "}
          <span data-rh-word="true" data-rh-explicit="0">
            it
          </span>{" "}
          <span data-rh-word="true" data-rh-explicit="0">
            before
          </span>{" "}
          <span data-rh-word="true" data-rh-explicit="0">
            you
          </span>{" "}
          <span data-rh-word="true" data-rh-explicit="0">
            copy
          </span>{" "}
          <span data-rh-word="true" data-rh-explicit="0">
            it.
          </span>
        </h2>
        <p className="text-body text-foreground-muted">
          Circular Slider, exactly as it runs in the library. Drag it, then change how it moves.
        </p>
        <a className="group relative inline-flex items-baseline align-baseline transition-[padding-left,color] duration-500 ease-power3-out pl-0 hover:pl-[1.4em] data-[active=true]:pl-[1.4em] text-body-sm self-start" href="/animations/circular-slider">
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 my-auto size-[0.75em] -translate-y-[0.05em] bg-brand left-[0.25em] -rotate-90 scale-0 transition-transform duration-500 ease-out-back group-hover:rotate-0 group-hover:scale-100 group-data-[active=true]:rotate-0 group-data-[active=true]:scale-100">
          </span>
          <span className="pointer-events-none inline-flex items-center">
            <span>
              Open the component
            </span>
          </span>
        </a>
      </div>
      <div className="col-span-12 bg-background lg:col-span-4 lg:p-32">
        <div className="flex flex-col gap-12 ">
          <div className="flex items-center justify-between">
            <p className="text-h5 font-medium text-foreground">
              Customize
            </p>
          </div>
          <div className="flex flex-col gap-20">
            <div className="flex flex-col gap-8">
              <ul className="m-0 flex list-none flex-col gap-8 p-0">
                <li title="Sets the slider behavior type. &#x27;snap&#x27; snaps to the nearest item after drag. &#x27;free&#x27; allows continuous rotation without snapping." className="flex h-40 items-center justify-between gap-12 border border-foreground/[0.08] bg-foreground/[0.04] pl-12 pr-6 ">
                  <span className="truncate text-body-sm text-foreground/80">
                    Movement
                  </span>
                  <div className="relative inline-block max-w-[55%] shrink-0">
                    <button type="button" aria-label="Movement" aria-haspopup="listbox" aria-expanded="false" className="inline-flex w-full items-center justify-between gap-8 border border-foreground/10 bg-foreground/[0.05] px-10 text-foreground transition-colors hover:bg-foreground/[0.08] focus-visible:border-foreground/40 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 text-[13px] font-sans h-28">
                      <span className="flex min-w-0 items-center gap-8">
                        <span className="truncate">
                          snap
                        </span>
                      </span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true" className="size-12 shrink-0 text-foreground-muted transition-transform duration-(--duration-quick) ease-(--ease-expo-out)">
                        <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z" />
                      
                    </svg>
                  </button>
                </div>
              </li>
              <li title="Duration in seconds for snap animations (arrow navigation and autoPlay in snap mode)">
                <div className="group relative h-40 select-none overflow-hidden border border-foreground/[0.08] bg-foreground/[0.04] transition-colors duration-(--duration-quick) ease-(--ease-expo-out) hover:bg-foreground/[0.055] data-[dragging]:border-foreground/[0.14] data-[dragging]:bg-foreground/[0.06]">
                  <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "12.5%" }}>
                  </span>
                  <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "25%" }}>
                  </span>
                  <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "37.5%" }}>
                  </span>
                  <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "50%" }}>
                  </span>
                  <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "62.5%" }}>
                  </span>
                  <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "75%" }}>
                  </span>
                  <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "87.5%" }}>
                  </span>
                  <div aria-hidden="true" className="absolute inset-y-2 left-0 w-full bg-foreground/[0.07] transition-[background-color] duration-(--duration-quick) group-data-[dragging]:bg-foreground/[0.09]">
                  </div>
                  <span aria-hidden="true" className="pointer-events-none absolute top-[13px] h-14 w-4" style={{ "left": "calc(var(--p, 0) * 100%)", "marginLeft": "-2px" }}>
                    <span className="block h-full w-full bg-foreground/50 transition-[background-color] duration-(--duration-quick) group-hover:bg-foreground/70 group-data-[dragging]:bg-foreground">
                    </span>
                  </span>
                  <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-12">
                    <span className="truncate text-body-sm text-foreground/80">
                      Duration
                    </span>
                    <span className="inline-flex items-center text-body-sm text-foreground">
                      <button type="button" tabIndex={0} aria-label="Edit Duration value" className="pointer-events-auto inline-flex cursor-text items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/30">
                        <span className="inline-flex items-center tabular-nums" role="img" aria-label="0.6">
                          <span aria-hidden="true" className="inline-block overflow-hidden" style={{ "height": "20px" }}>
                            <span className="flex flex-col">
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                9
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                0
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                1
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                2
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                3
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                4
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                5
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                6
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                7
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                8
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                9
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                0
                              </span>
                            </span>
                          </span>
                          <span aria-hidden="true">
                            .
                          </span>
                          <span aria-hidden="true" className="inline-block overflow-hidden" style={{ "height": "20px" }}>
                            <span className="flex flex-col">
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                9
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                0
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                1
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                2
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                3
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                4
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                5
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                6
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                7
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                8
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                9
                              </span>
                              <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                                0
                              </span>
                            </span>
                          </span>
                        </span>
                      </button>
                    </span>
                  </div>
                  <input type="range" aria-label="Duration" min="0.3" max="1.4" step="0.1" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 disabled:cursor-default" defaultValue="0.6" />
                </div>
              </li>
              <li title="GSAP easing function for snap animations" className="flex h-40 items-center justify-between gap-12 border border-foreground/[0.08] bg-foreground/[0.04] pl-12 pr-6 ">
                <span className="truncate text-body-sm text-foreground/80">
                  Ease
                </span>
                <div className="relative inline-block w-[55%] shrink-0">
                  <button type="button" aria-label="Ease" aria-haspopup="listbox" aria-expanded="false" className="inline-flex h-28 w-full items-center justify-between gap-8 border border-foreground/10 bg-foreground/[0.05] px-10 text-[13px] font-sans text-foreground transition-colors hover:bg-foreground/[0.08] focus-visible:border-foreground/40 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40">
                    <span className="flex min-w-0 items-center gap-8">
                      <svg viewBox="0 0 44 26" aria-hidden="true" className="h-16 w-28 shrink-0 text-foreground-muted">
                        <path d="M3.0,23.0 L3.8,20.3 L4.6,17.7 L5.4,15.1 L6.2,12.8 L7.0,10.7 L7.8,8.9 L8.5,7.4 L9.3,6.1 L10.1,5.1 L10.9,4.3 L11.7,3.8 L12.5,3.4 L13.3,3.1 L14.1,3.0 L14.9,3.0 L15.7,3.0 L16.5,3.2 L17.3,3.3 L18.0,3.4 L18.8,3.6 L19.6,3.8 L20.4,3.9 L21.2,4.1 L22.0,4.2 L22.8,4.3 L23.6,4.4 L24.4,4.5 L25.2,4.6 L26.0,4.6 L26.8,4.7 L27.5,4.7 L28.3,4.7 L29.1,4.7 L29.9,4.7 L30.7,4.7 L31.5,4.7 L32.3,4.7 L33.1,4.7 L33.9,4.7 L34.7,4.7 L35.5,4.7 L36.3,4.7 L37.0,4.7 L37.8,4.6 L38.6,4.6 L39.4,4.6 L40.2,4.6 L41.0,4.6" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                      
                    </svg>
                    <span className="truncate">
                      Elastic out(1, 0
                    </span>
                  </span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true" className="size-12 shrink-0 text-foreground-muted transition-transform duration-(--duration-quick) ease-(--ease-expo-out)">
                    <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z" />
                  
                </svg>
              </button>
            </div>
          </li>
          <li title="Controls spacing between cards (all breakpoints). Higher values = more spacing. Use breakpoint-specific attributes for responsive control.">
            <div className="group relative h-40 select-none overflow-hidden border border-foreground/[0.08] bg-foreground/[0.04] transition-colors duration-(--duration-quick) ease-(--ease-expo-out) hover:bg-foreground/[0.055] data-[dragging]:border-foreground/[0.14] data-[dragging]:bg-foreground/[0.06]">
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "12.5%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "25%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "37.5%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "50%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "62.5%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "75%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "87.5%" }}>
              </span>
              <div aria-hidden="true" className="absolute inset-y-2 left-0 w-full bg-foreground/[0.07] transition-[background-color] duration-(--duration-quick) group-data-[dragging]:bg-foreground/[0.09]">
              </div>
              <span aria-hidden="true" className="pointer-events-none absolute top-[13px] h-14 w-4" style={{ "left": "calc(var(--p, 0) * 100%)", "marginLeft": "-2px" }}>
                <span className="block h-full w-full bg-foreground/50 transition-[background-color] duration-(--duration-quick) group-hover:bg-foreground/70 group-data-[dragging]:bg-foreground">
                </span>
              </span>
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-12">
                <span className="truncate text-body-sm text-foreground/80">
                  Curve
                </span>
                <span className="inline-flex items-center text-body-sm text-foreground">
                  <button type="button" tabIndex={0} aria-label="Edit Curve value" className="pointer-events-auto inline-flex cursor-text items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/30">
                    <span className="inline-flex items-center tabular-nums" role="img" aria-label="5.0">
                      <span aria-hidden="true" className="inline-block overflow-hidden" style={{ "height": "20px" }}>
                        <span className="flex flex-col">
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            9
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            0
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            1
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            2
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            3
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            4
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            5
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            6
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            7
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            8
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            9
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            0
                          </span>
                        </span>
                      </span>
                      <span aria-hidden="true">
                        .
                      </span>
                      <span aria-hidden="true" className="inline-block overflow-hidden" style={{ "height": "20px" }}>
                        <span className="flex flex-col">
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            9
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            0
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            1
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            2
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            3
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            4
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            5
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            6
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            7
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            8
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            9
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            0
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>
                </span>
              </div>
              <input type="range" aria-label="Curve" min="1" max="12" step="0.5" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 disabled:cursor-default" defaultValue="5" />
            </div>
          </li>
          <li title="Autoplay interval in milliseconds. Set to 0 to disable.">
            <div className="group relative h-40 select-none overflow-hidden border border-foreground/[0.08] bg-foreground/[0.04] transition-colors duration-(--duration-quick) ease-(--ease-expo-out) hover:bg-foreground/[0.055] data-[dragging]:border-foreground/[0.14] data-[dragging]:bg-foreground/[0.06]">
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "12.5%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "25%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "37.5%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "50%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "62.5%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "75%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "87.5%" }}>
              </span>
              <div aria-hidden="true" className="absolute inset-y-2 left-0 w-full bg-foreground/[0.07] transition-[background-color] duration-(--duration-quick) group-data-[dragging]:bg-foreground/[0.09]">
              </div>
              <span aria-hidden="true" className="pointer-events-none absolute top-[13px] h-14 w-4" style={{ "left": "calc(var(--p, 0) * 100%)", "marginLeft": "-2px" }}>
                <span className="block h-full w-full bg-foreground/50 transition-[background-color] duration-(--duration-quick) group-hover:bg-foreground/70 group-data-[dragging]:bg-foreground">
                </span>
              </span>
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-12">
                <span className="truncate text-body-sm text-foreground/80">
                  Autoplay
                </span>
                <span className="inline-flex items-center text-body-sm text-foreground">
                  <button type="button" tabIndex={0} aria-label="Edit Autoplay value" className="pointer-events-auto inline-flex cursor-text items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/30">
                    <span className="inline-flex items-center tabular-nums" role="img" aria-label="0">
                      <span aria-hidden="true" className="inline-block overflow-hidden" style={{ "height": "20px" }}>
                        <span className="flex flex-col">
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            9
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            0
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            1
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            2
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            3
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            4
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            5
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            6
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            7
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            8
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            9
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            0
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>
                </span>
              </div>
              <input type="range" aria-label="Autoplay" min="0" max="12000" step="500" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 disabled:cursor-default" defaultValue="0" />
            </div>
          </li>
          <li title="Card spacing multiplier for mobile (479px and below). Ideal for Webflow where CSS variables aren&#x27;t available.">
            <div className="group relative h-40 select-none overflow-hidden border border-foreground/[0.08] bg-foreground/[0.04] transition-colors duration-(--duration-quick) ease-(--ease-expo-out) hover:bg-foreground/[0.055] data-[dragging]:border-foreground/[0.14] data-[dragging]:bg-foreground/[0.06]">
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "12.5%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "25%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12] max-sm:hidden" style={{ "left": "37.5%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "50%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "62.5%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "75%" }}>
              </span>
              <span aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/[0.12]" style={{ "left": "87.5%" }}>
              </span>
              <div aria-hidden="true" className="absolute inset-y-2 left-0 w-full bg-foreground/[0.07] transition-[background-color] duration-(--duration-quick) group-data-[dragging]:bg-foreground/[0.09]">
              </div>
              <span aria-hidden="true" className="pointer-events-none absolute top-[13px] h-14 w-4" style={{ "left": "calc(var(--p, 0) * 100%)", "marginLeft": "-2px" }}>
                <span className="block h-full w-full bg-foreground/50 transition-[background-color] duration-(--duration-quick) group-hover:bg-foreground/70 group-data-[dragging]:bg-foreground">
                </span>
              </span>
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-12">
                <span className="truncate text-body-sm text-foreground/80">
                  Curve on mobile
                </span>
                <span className="inline-flex items-center text-body-sm text-foreground">
                  <button type="button" tabIndex={0} aria-label="Edit Curve on mobile value" className="pointer-events-auto inline-flex cursor-text items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/30">
                    <span className="inline-flex items-center tabular-nums" role="img" aria-label="9.0">
                      <span aria-hidden="true" className="inline-block overflow-hidden" style={{ "height": "20px" }}>
                        <span className="flex flex-col">
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            9
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            0
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            1
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            2
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            3
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            4
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            5
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            6
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            7
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            8
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            9
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            0
                          </span>
                        </span>
                      </span>
                      <span aria-hidden="true">
                        .
                      </span>
                      <span aria-hidden="true" className="inline-block overflow-hidden" style={{ "height": "20px" }}>
                        <span className="flex flex-col">
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            9
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            0
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            1
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            2
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            3
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            4
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            5
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            6
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            7
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            8
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            9
                          </span>
                          <span className="flex items-center justify-center" style={{ "height": "20px" }}>
                            0
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>
                </span>
              </div>
              <input type="range" aria-label="Curve on mobile" min="3" max="12" step="0.5" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 disabled:cursor-default" defaultValue="9" />
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>
<div className="col-span-12 flex flex-wrap items-center justify-between gap-16 bg-background lg:col-span-4 lg:flex-nowrap lg:p-32">
  <div className="flex items-center gap-12">
    <p className="text-body-sm whitespace-nowrap text-foreground-muted">
      Available in
    </p>
    <span role="img" aria-label="HTML, React, Vue" className="flex items-center gap-12 text-foreground">
      <span aria-hidden="true" className="flex size-20 items-center justify-center">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="">
          <path d="M2.75781 2.00806H13.2438L12.2898 12.7747L7.98915 13.9921L3.71315 12.7747L2.75781 2.00806ZM6.26848 6.87606L6.15315 5.51939L11.1751 5.52072L11.2905 4.21206L4.71048 4.21072L5.05848 8.20939H9.61515L9.45315 9.92006L8.00048 10.3214L6.52448 9.91806L6.43048 8.86472H5.12781L5.29248 10.9467L8.00048 11.6707L10.6858 10.9507L11.0578 6.87672L6.26848 6.87606Z" fill="currentColor" />
        
      </svg>
    </span>
    <span aria-hidden="true" className="flex size-20 items-center justify-center">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="">
        <g>
          <path d="M9.48667 8.00277C9.48667 8.39801 9.32971 8.77706 9.0503 9.0566C8.77089 9.33613 8.3919 9.49326 7.99667 9.49344C7.60132 9.49344 7.22216 9.33639 6.94261 9.05683C6.66305 8.77728 6.506 8.39812 6.506 8.00277C6.506 7.60754 6.66296 7.22848 6.94237 6.94895C7.22178 6.66941 7.60077 6.51228 7.996 6.51211C8.39135 6.51211 8.77051 6.66916 9.05006 6.94871C9.32961 7.22827 9.48667 7.60742 9.48667 8.00277ZM11.252 0.876106C10.3547 0.876106 9.18067 1.51611 7.99333 2.62411C6.80667 1.52211 5.632 0.889439 4.73533 0.889439C4.462 0.889439 4.21333 0.951439 3.998 1.07477C3.08133 1.60344 2.876 3.25077 3.34933 5.31811C1.32 5.94477 0 6.94677 0 8.00277C0 9.06277 1.32667 10.0674 3.362 10.6894C2.89267 12.7648 3.102 14.4148 4.02067 14.9428C4.234 15.0674 4.48067 15.1261 4.75533 15.1261C5.652 15.1261 6.82667 14.4861 8.014 13.3768C9.20067 14.4794 10.3753 15.1121 11.272 15.1121C11.5453 15.1121 11.794 15.0521 12.0093 14.9288C12.9253 14.4008 13.1313 12.7534 12.658 10.6854C14.68 10.0641 16 9.06011 16 8.00277C16 6.94277 14.6733 5.93811 12.638 5.31477C13.1073 3.24144 12.898 1.59011 11.9793 1.06144C11.7572 0.936634 11.5068 0.872701 11.252 0.876106ZM11.2487 1.60277V1.60677C11.3987 1.60677 11.5193 1.63611 11.6207 1.69144C12.0647 1.94611 12.2573 2.91477 12.1073 4.16077C12.0713 4.46744 12.0127 4.79077 11.9407 5.12077C11.259 4.95588 10.567 4.83694 9.86933 4.76477C9.4537 4.19158 9.00049 3.6466 8.51267 3.13344C9.574 2.14677 10.5707 1.60544 11.2493 1.60344L11.2487 1.60277ZM4.73533 1.61611C5.41 1.61611 6.41133 2.15477 7.47533 3.13611C7.018 3.61611 6.562 4.16077 6.12867 4.76411C5.42949 4.83595 4.73607 4.95579 4.05333 5.12277C3.98174 4.81012 3.92523 4.49419 3.884 4.17611C3.73067 2.93077 3.92 1.96277 4.36 1.70477C4.48667 1.64477 4.62667 1.61944 4.73533 1.61611ZM7.99 3.64944C8.294 3.96233 8.59622 4.30988 8.89667 4.69211C8.60333 4.67877 8.30333 4.66944 8 4.66944C7.69289 4.66899 7.39067 4.67655 7.09333 4.69211C7.38667 4.31077 7.69 3.96211 7.99 3.64944ZM8 5.40011C8.49333 5.40011 8.98467 5.42277 9.468 5.46211C9.73911 5.85055 10.002 6.26388 10.2567 6.70211C10.5042 7.12922 10.7304 7.56166 10.9353 7.99944C10.73 8.43611 10.5047 8.87277 10.26 9.29944C10.0067 9.73944 9.74467 10.1581 9.47333 10.5461C8.49481 10.6319 7.51071 10.633 6.532 10.5494C6.25234 10.147 5.98923 9.73334 5.74333 9.30944C5.49578 8.88233 5.26956 8.44988 5.06467 8.01211C5.27055 7.56818 5.49587 7.13354 5.74 6.70944C5.99333 6.26944 6.25533 5.85211 6.52667 5.46411C7.01657 5.4206 7.50817 5.3988 8 5.39877V5.40011ZM5.57667 5.56944C5.41667 5.82077 5.25667 6.07811 5.10733 6.34277C4.958 6.60277 4.81689 6.86366 4.684 7.12544C4.50733 6.68811 4.35733 6.25211 4.23333 5.82744C4.66 5.72744 5.11 5.63811 5.57667 5.56944ZM10.4167 5.56944C10.8807 5.63744 11.3264 5.72344 11.754 5.82744C11.634 6.24877 11.484 6.68211 11.314 7.11611C11.0419 6.58547 10.7426 6.06923 10.4173 5.56944H10.4167ZM12.4587 6.01944C12.7818 6.11988 13.0873 6.23055 13.3753 6.35144C14.53 6.84477 15.2767 7.49011 15.2767 8.00211C15.2733 8.51411 14.5267 9.16211 13.372 9.65211C13.092 9.77211 12.7853 9.88011 12.4687 9.98077C12.2684 9.30308 12.0234 8.63941 11.7353 7.99411C12.0353 7.31611 12.2753 6.65411 12.4587 6.01811V6.01944ZM3.52867 6.02211C3.714 6.66211 3.95867 7.32677 4.262 8.00877C3.9757 8.65008 3.7338 9.3103 3.538 9.98477C3.21533 9.88477 2.90867 9.77277 2.62467 9.65144C1.47 9.16011 0.723333 8.51411 0.723333 8.00211C0.723333 7.49011 1.47 6.84077 2.62467 6.35144C2.90467 6.23144 3.21133 6.12344 3.52867 6.02211ZM11.314 8.87544C11.4907 9.31344 11.6407 9.75011 11.7647 10.1741C11.338 10.2788 10.8873 10.3674 10.4207 10.4341C10.7454 9.93036 11.0431 9.4101 11.314 8.87544ZM4.684 8.88877C4.81733 9.15011 4.95733 9.41077 5.11067 9.67211C5.264 9.93255 5.42067 10.1866 5.58067 10.4341C5.13115 10.3691 4.68489 10.2832 4.24333 10.1768C4.36333 9.75677 4.514 9.32211 4.68333 8.88811L4.684 8.88877ZM11.9467 10.8801C12.0213 11.2088 12.08 11.5254 12.116 11.8288C12.2693 13.0741 12.08 14.0421 11.64 14.3008C11.542 14.3608 11.4147 14.3861 11.2647 14.3861C10.59 14.3861 9.58867 13.8481 8.52467 12.8661C8.982 12.3861 9.438 11.8421 9.87133 11.2394C10.6093 11.1608 11.3073 11.0401 11.9467 10.8801ZM4.06 10.8868C4.7 11.0428 5.39733 11.1634 6.13133 11.2414C6.57133 11.8448 7.028 12.3928 7.488 12.8721C6.42467 13.8608 5.42667 14.4021 4.748 14.4021C4.61984 14.4027 4.4934 14.3725 4.37933 14.3141C3.93533 14.0608 3.74267 13.0914 3.89267 11.8454C3.92867 11.5388 3.988 11.2161 4.06 10.8868ZM7.1 11.3134C7.39378 11.3277 7.69267 11.3352 7.99667 11.3361C8.30378 11.3366 8.606 11.329 8.90333 11.3134C8.61 11.6948 8.30667 12.0434 8.00667 12.3568C7.70267 12.043 7.40044 11.6952 7.1 11.3134Z" fill="currentColor" />
        
      </g>
    </svg>
  </span>
  <span aria-hidden="true" className="flex size-20 items-center justify-center">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="">
      <path d="M9.6 1.6 8 4.373 6.4 1.6H1.067L8 13.6l6.933-12H9.6Zm-6.681.978h2.434L8 7.34l2.647-4.762h2.434L8 11.6 2.919 2.578Z" fill="currentColor" />
    
  </svg>
</span>
</span>
</div>
<a className="text-body-sm font-medium normal-case tracking-normal font-sans group inline-flex min-w-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap outline-none transition-transform duration-(--duration-quick) ease-(--ease-back-out) hover:scale-[0.95] data-[active=true]:scale-[0.95] disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:cursor-default" href="/animations">
  <span className="pointer-events-none flex w-full items-center justify-center transition-colors duration-(--duration-quick) ease-(--ease-expo-out) h-32 px-10 lg:h-40 lg:px-14 bg-brand text-[#141314] group-hover:bg-[color-mix(in_srgb,var(--brand),#000_10%)] group-data-[active=true]:bg-[color-mix(in_srgb,var(--brand),#000_10%)]">
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
        See all 186 components
      </span>
      <span aria-hidden="true" className="absolute left-0 top-full w-full block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
        See all 186 components
      </span>
    </span>
  </span>
</a>
</div>
</div>
</div>
</section>

    </>
  );
}
