"use client";

import { useRef } from "react";

export function ComponentsGridSection() {
  const ref = useRef<HTMLElement>(null);

  return (
    <>
      <section data-theme="dark" id="anm-just-shipped" className="overflow-hidden bg-background py-64 text-foreground lg:py-160" style={{ "--ss-w": "min(64vw, 880px)", "--ss-h": "calc(min(64vw, 880px) * 0.62)" }}>
  <div className="v2-container flex flex-col gap-16">
    <h2 className="text-h2 font-medium text-balance" style={{ "visibility": "hidden" }}>
      <span data-rh-word="true" data-rh-explicit="0">
        Just
      </span>{" "}
      <span data-rh-word="true" data-rh-explicit="0">
        shipped
      </span>
    </h2>
    <p className="text-body-lg max-w-[40rem] text-foreground-muted">
      186 components and counting. Click one to take a closer look.
    </p>
  </div>
  <div className="v2-container">
    <div className="relative w-full cursor-grab touch-pan-y select-none active:cursor-grabbing h-[calc(var(--ss-h)_+_240px)] [--ss-gap:32px] lg:h-[calc(var(--ss-h)_+_336px)] lg:[--ss-gap:80px] mt-32 lg:mt-64">
      <a href="/animations/gooey-preloader" aria-label="Gooey Preloader" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/experimental/gooey-preloader/gooey-preloader_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/experimental/gooey-preloader/gooey-preloader_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/experimental/gooey-preloader/gooey-preloader_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/experimental/gooey-preloader/gooey-preloader_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/experimental/gooey-preloader/gooey-preloader_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Gooey Preloader
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/shape-reveal" aria-label="Shape Reveal" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/scroll/shape-reveal/shape-reveal_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/scroll/shape-reveal/shape-reveal_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/scroll/shape-reveal/shape-reveal_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/scroll/shape-reveal/shape-reveal_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/scroll/shape-reveal/shape-reveal_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Shape Reveal
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/bubble-tabs" aria-label="Bubble Tabs" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/ui-component/bubble-tabs/bubble-tabs_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/ui-component/bubble-tabs/bubble-tabs_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/bubble-tabs/bubble-tabs_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/bubble-tabs/bubble-tabs_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/bubble-tabs/bubble-tabs_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Bubble Tabs
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/card-transition" aria-label="Card Transition" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/transition/card-transition/card-transition_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/transition/card-transition/card-transition_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/transition/card-transition/card-transition_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/transition/card-transition/card-transition_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/transition/card-transition/card-transition_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Card Transition
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/word-stream" aria-label="Word Stream" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/section/word-stream/word-stream_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/section/word-stream/word-stream_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/section/word-stream/word-stream_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/section/word-stream/word-stream_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/section/word-stream/word-stream_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Word Stream
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/wipe-transition" aria-label="Wipe Transition" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/transition/wipe-transition/wipe-transition_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/transition/wipe-transition/wipe-transition_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/transition/wipe-transition/wipe-transition_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/transition/wipe-transition/wipe-transition_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/transition/wipe-transition/wipe-transition_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Wipe Transition
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/bend-slider" aria-label="Bend Slider" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/ui-component/bend-slider/bend-slider_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/ui-component/bend-slider/bend-slider_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/bend-slider/bend-slider_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/bend-slider/bend-slider_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/bend-slider/bend-slider_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Bend Slider
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/edge-carousel" aria-label="Edge Carousel" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/shader/edge-carousel/edge-carousel_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/shader/edge-carousel/edge-carousel_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/shader/edge-carousel/edge-carousel_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/shader/edge-carousel/edge-carousel_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/shader/edge-carousel/edge-carousel_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Edge Carousel
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/split-reveal" aria-label="Split Reveal" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/section-transition/split-reveal/split-reveal_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/section-transition/split-reveal/split-reveal_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/split-reveal/split-reveal_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/split-reveal/split-reveal_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/split-reveal/split-reveal_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Split Reveal
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/section-stack" aria-label="Section Stack" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/section-transition/section-stack/section-stack_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/section-transition/section-stack/section-stack_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/section-stack/section-stack_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/section-stack/section-stack_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/section-stack/section-stack_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Section Stack
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/color-shift" aria-label="Color Shift" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/section-transition/color-shift/color-shift_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/section-transition/color-shift/color-shift_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/color-shift/color-shift_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/color-shift/color-shift_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/color-shift/color-shift_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Color Shift
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/mask-slider" aria-label="Mask Slider" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/ui-component/mask-slider/mask-slider_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/ui-component/mask-slider/mask-slider_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/mask-slider/mask-slider_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/mask-slider/mask-slider_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/mask-slider/mask-slider_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Mask Slider
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/focus-tiles" aria-label="Focus Tiles" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/shader/focus-tiles/focus-tiles_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/shader/focus-tiles/focus-tiles_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/shader/focus-tiles/focus-tiles_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/shader/focus-tiles/focus-tiles_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/shader/focus-tiles/focus-tiles_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Focus Tiles
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/depth-stack" aria-label="Depth Stack" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/ui-component/depth-stack/depth-stack_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/ui-component/depth-stack/depth-stack_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/depth-stack/depth-stack_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/depth-stack/depth-stack_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/ui-component/depth-stack/depth-stack_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Depth Stack
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/image-handoff" aria-label="Image Handoff" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/section-transition/image-handoff/image-handoff_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/section-transition/image-handoff/image-handoff_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/image-handoff/image-handoff_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/image-handoff/image-handoff_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/image-handoff/image-handoff_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Image Handoff
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/shape-stretch" aria-label="Shape Stretch" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/section/shape-stretch/shape-stretch_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/section/shape-stretch/shape-stretch_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/section/shape-stretch/shape-stretch_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/section/shape-stretch/shape-stretch_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/section/shape-stretch/shape-stretch_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Shape Stretch
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/morph-gap" aria-label="Morph Gap" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/scroll/morph-gap/morph-gap_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/scroll/morph-gap/morph-gap_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/scroll/morph-gap/morph-gap_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/scroll/morph-gap/morph-gap_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/scroll/morph-gap/morph-gap_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Morph Gap
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/horizon-gradient" aria-label="Horizon Gradient" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/section-transition/horizon-gradient/horizon-gradient_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/section-transition/horizon-gradient/horizon-gradient_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/horizon-gradient/horizon-gradient_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/horizon-gradient/horizon-gradient_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/horizon-gradient/horizon-gradient_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Horizon Gradient
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/condensation" aria-label="Condensation" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/shader/condensation/condensation_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/shader/condensation/condensation_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/shader/condensation/condensation_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/shader/condensation/condensation_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/shader/condensation/condensation_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Condensation
            </span>
          </span>
        </span>
      </a>
      <a href="/animations/card-expand" aria-label="Card Expand" draggable="false" className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform">
        <span className="absolute inset-0 origin-top-left will-change-transform bg-surface">
        </span>
        <span className="absolute inset-0 overflow-hidden bg-surface">
          <img src="https://annnimate.b-cdn.net/video-thumbnails/section-transition/card-expand/card-expand_cover.avif?width=720" srcSet="https://annnimate.b-cdn.net/video-thumbnails/section-transition/card-expand/card-expand_cover.avif?width=480 480w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/card-expand/card-expand_cover.avif?width=720 720w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/card-expand/card-expand_cover.avif?width=1080 1080w, https://annnimate.b-cdn.net/video-thumbnails/section-transition/card-expand/card-expand_cover.avif?width=1600 1600w" sizes="(min-width: 1024px) 40vw, 75vw" alt="" loading="lazy" draggable="false" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
        </span>
        <span className="absolute inset-0 origin-top-left will-change-transform pointer-events-none bg-black opacity-0">
        </span>
        <span className="absolute top-full right-0 left-0 flex h-48 items-center">
          <span className="block min-w-0 overflow-hidden">
            <span className="text-body-sm block truncate font-medium">
              Card Expand
            </span>
          </span>
        </span>
      </a>
      <div className="absolute top-[calc(50%_+_var(--ss-h)/2_+_48px_+_var(--ss-gap))] right-0 left-0 z-[200] flex items-center justify-center gap-8">
        <button type="button" aria-label="Previous" className="inline-flex size-40 cursor-pointer items-center justify-center bg-surface text-foreground transition-[background-color,scale] duration-200 ease-(--ease-expo-out) hover:bg-surface/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/60 active:scale-90">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" className="size-16">
            <path d="M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z" />
          
        </svg>
      </button>
      <button type="button" aria-label="Next" className="inline-flex size-40 cursor-pointer items-center justify-center bg-surface text-foreground transition-[background-color,scale] duration-200 ease-(--ease-expo-out) hover:bg-surface/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/60 active:scale-90">
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" className="size-16">
          <path d="M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z" />
        
      </svg>
    </button>
  </div>
</div>
</div>
</section>

    </>
  );
}
