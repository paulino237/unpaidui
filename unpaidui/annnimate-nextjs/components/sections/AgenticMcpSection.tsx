"use client";

import { useRef } from "react";

export function AgenticMcpSection() {
  const ref = useRef<HTMLElement>(null);

  return (
    <>
      <section data-theme="dark" className="overflow-hidden bg-background py-64 text-foreground lg:py-160">
  <div className="v2-container grid grid-cols-12 items-center gap-x-24 gap-y-48">
    <div className="contents lg:col-span-5 lg:col-start-2 lg:flex lg:flex-col">
      <h2 className="text-h2 col-span-12 max-w-[16ch] font-medium text-balance" style={{ "visibility": "hidden" }}>
        <span data-rh-word="true" data-rh-explicit="0">
          Made
        </span>{" "}
        <span data-rh-word="true" data-rh-explicit="0">
          for
        </span>{" "}
        <span data-rh-word="true" data-rh-explicit="0">
          agentic
        </span>{" "}
        <span data-rh-word="true" data-rh-explicit="0">
          coding.
        </span>
      </h2>
      <div className="order-3 col-span-12 flex flex-col items-start lg:order-none lg:mt-48">
        <div className="flex max-w-full items-stretch gap-8">
          <div className="">
            <div className="relative inline-flex items-stretch overflow-x-auto bg-foreground/[0.04] [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden min-w-0" role="radiogroup" aria-label="Connect your agent">
              <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 bg-foreground/10 opacity-0" style={{ "zIndex": "1" }}>
              </span>
              <button type="button" data-flip-id="0" role="radio" aria-checked="true" tabIndex={0} className="relative z-10 inline-flex items-center gap-8 whitespace-nowrap px-16 py-12 text-mono-sm shrink-0 transition-colors duration-(--duration-fast) ease-(--ease-expo-out) focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-foreground/30 text-foreground">
                <span className="flex shrink-0 items-center justify-center size-14">
                  <svg className="size-14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                    <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
                  
                </svg>
              </span>
              <span>
                Claude Code
              </span>
            </button>
            <button type="button" data-flip-id="1" role="radio" aria-checked="false" tabIndex={-1} className="relative z-10 inline-flex items-center gap-8 whitespace-nowrap px-16 py-12 text-mono-sm shrink-0 transition-colors duration-(--duration-fast) ease-(--ease-expo-out) focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-foreground/30 text-foreground/70 hover:text-foreground">
              <span className="flex shrink-0 items-center justify-center size-14">
                <svg className="size-14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23" />
                
              </svg>
            </span>
            <span>
              Cursor
            </span>
          </button>
          <button type="button" data-flip-id="2" role="radio" aria-checked="false" tabIndex={-1} className="relative z-10 inline-flex items-center gap-8 whitespace-nowrap px-16 py-12 text-mono-sm shrink-0 transition-colors duration-(--duration-fast) ease-(--ease-expo-out) focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-foreground/30 text-foreground/70 hover:text-foreground">
            <span className="flex shrink-0 items-center justify-center size-14">
              <svg className="size-14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
              
            </svg>
          </span>
          <span>
            VS Code
          </span>
        </button>
      </div>
    </div>
    <button type="button" aria-label="Next agent" className="relative inline-flex shrink-0 cursor-pointer items-center justify-center bg-surface text-foreground transition-[background-color,scale] duration-200 ease-(--ease-expo-out) hover:bg-surface/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/60 active:scale-90">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" className="size-16">
        <path d="M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z" />
      
    </svg>
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      <rect x="0" y="0" width="100" height="100" fill="none" stroke="currentColor" strokeOpacity="0.6" strokeDasharray="400" strokeDashoffset="400" strokeWidth="2.5" />
    
  </svg>
</button>
</div>
<div className="mt-24 grid w-full max-w-[34rem] grid-cols-[minmax(0,1fr)] lg:mt-32">
  <div aria-hidden="false" className="col-start-1 row-start-1 flex flex-col items-start gap-24">
    <p className="text-body-lg text-foreground-muted">
      Run this once in your terminal, then sign in with your Annnimate account and ask for what you need.
    </p>
    <button type="button" className="text-body-sm font-medium normal-case tracking-normal font-sans group inline-flex min-w-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap outline-none transition-transform duration-(--duration-quick) ease-(--ease-back-out) hover:scale-[0.95] data-[active=true]:scale-[0.95] disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:cursor-default">
      <span className="pointer-events-none flex w-full items-center justify-center transition-colors duration-(--duration-quick) ease-(--ease-expo-out) h-32 px-10 lg:h-40 lg:px-14 bg-surface text-foreground group-hover:bg-[color-mix(in_srgb,var(--surface),#000_10%)] group-data-[active=true]:bg-[color-mix(in_srgb,var(--surface),#000_10%)]">
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
            Copy command
          </span>
          <span aria-hidden="true" className="absolute left-0 top-full w-full block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
            Copy command
          </span>
        </span>
      </span>
    </button>
  </div>
  <div aria-hidden="true" inert className="col-start-1 row-start-1 flex flex-col items-start gap-24 invisible opacity-0">
    <p className="text-body-lg text-foreground-muted">
      One click adds the server to Cursor, then sign in with your Annnimate account and ask for what you need.
    </p>
    <a className="text-body-sm font-medium normal-case tracking-normal font-sans group inline-flex min-w-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap outline-none transition-transform duration-(--duration-quick) ease-(--ease-back-out) hover:scale-[0.95] data-[active=true]:scale-[0.95] disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:cursor-default" href="cursor://anysphere.cursor-deeplink/mcp/install?name=annnimate&amp;config=eyJ1cmwiOiJodHRwczovL2Fubm5pbWF0ZS5jb20vYXBpL21jcCJ9">
      <span className="pointer-events-none flex w-full items-center justify-center transition-colors duration-(--duration-quick) ease-(--ease-expo-out) h-32 px-10 lg:h-40 lg:px-14 bg-surface text-foreground group-hover:bg-[color-mix(in_srgb,var(--surface),#000_10%)] group-data-[active=true]:bg-[color-mix(in_srgb,var(--surface),#000_10%)]">
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
            Add to Cursor
          </span>
          <span aria-hidden="true" className="absolute left-0 top-full w-full block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
            Add to Cursor
          </span>
        </span>
      </span>
    </a>
  </div>
  <div aria-hidden="true" inert className="col-start-1 row-start-1 flex flex-col items-start gap-24 invisible opacity-0">
    <p className="text-body-lg text-foreground-muted">
      One click adds the server to VS Code, then sign in with your Annnimate account and ask for what you need.
    </p>
    <a className="text-body-sm font-medium normal-case tracking-normal font-sans group inline-flex min-w-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap outline-none transition-transform duration-(--duration-quick) ease-(--ease-back-out) hover:scale-[0.95] data-[active=true]:scale-[0.95] disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:cursor-default" target="_blank" rel="noopener noreferrer" href="https://vscode.dev/redirect/mcp/install?name=annnimate&amp;config=%7B%22name%22%3A%22annnimate%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fannnimate.com%2Fapi%2Fmcp%22%7D">
      <span className="pointer-events-none flex w-full items-center justify-center transition-colors duration-(--duration-quick) ease-(--ease-expo-out) h-32 px-10 lg:h-40 lg:px-14 bg-surface text-foreground group-hover:bg-[color-mix(in_srgb,var(--surface),#000_10%)] group-data-[active=true]:bg-[color-mix(in_srgb,var(--surface),#000_10%)]">
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
            Add to VS Code
          </span>
          <span aria-hidden="true" className="absolute left-0 top-full w-full block transition-transform duration-(--duration-snap) ease-(--ease-expo-out) group-hover:-translate-y-full group-data-[active=true]:-translate-y-full">
            Add to VS Code
          </span>
        </span>
      </span>
    </a>
  </div>
</div>
<figure className="mt-64 flex w-full max-w-[34rem] flex-col gap-24 lg:mt-80">
  <blockquote className="text-body-lg text-foreground-reading">
    “
    
    Annnimate has been a great addition to my workflow. Besides the fantastic, growing animation library, it&#x27;s intuitive, well-designed, and genuinely fun to use. Highly recommended for anyone looking to level up their projects. Oh, and it is agentic friendly too.
    
    ”
  </blockquote>
  <figcaption className="flex items-center gap-16">
    <a href="https://logoholik.com/" target="_blank" rel="noopener" aria-label="Studio Logoholik" className="flex size-40 shrink-0 items-center justify-center text-foreground transition-opacity duration-300 ease-(--ease-expo-out) hover:opacity-70">
      <svg className="size-32" viewBox="128 128 256 256" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M294.399 307.199H128V384H227.647C264.511 384 294.463 354.112 294.463 317.183V307.199H294.399Z" />
      
      <path d="M128 294.399V128H204.799V240.319C204.799 270.207 180.608 294.399 150.72 294.399H128Z" />
    
    <path d="M217.601 204.799H384V128H284.352C247.489 128 217.536 157.888 217.536 194.815V204.799H217.601Z" />
  
  <path d="M384 217.599V384H307.2V284.351C307.2 247.487 337.088 217.535 374.016 217.535H384V217.599Z" />

</svg>
</a>
<div className="flex flex-col gap-2">
  <span className="text-body-sm font-medium">
    Bojan Stefanović
  </span>
  <span className="text-body-sm text-foreground-muted">
    Founder, Studio Logoholik
  </span>
</div>
</figcaption>
</figure>
</div>
</div>
<div className="relative order-2 col-span-12 mt-24 aspect-square w-[min(52vw,520px)] justify-self-center lg:order-none lg:mt-0 lg:col-span-6 lg:col-start-7">
  <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
    <circle cx="50" cy="50" r="50" fill="none" stroke="currentColor" strokeOpacity="0.15" vectorEffect="non-scaling-stroke" />
  
</svg>
<span aria-hidden="true" className="absolute top-0 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 bg-brand">
</span>
<div className="group aspect-square cursor-pointer absolute inset-[12%]">
  <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff4ec_0%,#ff9e6b_22%,#fd551d_50%,#3a0f05_100%)] group-data-[gl=true]:hidden">
  </span>
</div>
<div className="absolute top-1/2 left-1/2">
  <button type="button" tabIndex={-1} aria-label="Claude Code" className="text-body-sm absolute top-0 left-0 flex cursor-pointer items-center gap-8 whitespace-nowrap text-foreground">
    <svg className="size-20 shrink-0 lg:size-14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
    
  </svg>
  <span className="max-lg:hidden">
    Claude Code
  </span>
</button>
<button type="button" tabIndex={-1} aria-label="Cursor" className="text-body-sm absolute top-0 left-0 flex cursor-pointer items-center gap-8 whitespace-nowrap text-foreground">
  <svg className="size-20 shrink-0 lg:size-14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23" />
  
</svg>
<span className="max-lg:hidden">
  Cursor
</span>
</button>
<button type="button" tabIndex={-1} aria-label="VS Code" className="text-body-sm absolute top-0 left-0 flex cursor-pointer items-center gap-8 whitespace-nowrap text-foreground">
  <svg className="size-20 shrink-0 lg:size-14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
  
</svg>
<span className="max-lg:hidden">
  VS Code
</span>
</button>
</div>
</div>
</div>
</section>

    </>
  );
}
