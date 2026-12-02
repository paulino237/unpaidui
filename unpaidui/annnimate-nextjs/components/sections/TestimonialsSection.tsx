"use client";

import { useRef } from "react";

export function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);

  return (
    <>
      <section data-theme="light" className="bg-background py-64 text-foreground lg:py-160">
  <div className="v2-container grid grid-cols-12 gap-x-24 gap-y-48">
    <div className="col-span-12 flex flex-col justify-between gap-48 lg:col-span-3">
      <h2 className="text-h2 font-medium text-balance" style={{ "visibility": "hidden" }}>
        <span data-rh-word="true" data-rh-explicit="0">
          The
        </span>{" "}
        <span data-rh-word="true" data-rh-explicit="0">
          people
        </span>{" "}
        <span data-rh-word="true" data-rh-explicit="0">
          using
        </span>{" "}
        <span data-rh-word="true" data-rh-explicit="0">
          it
        </span>{" "}
        <span data-rh-word="true" data-rh-explicit="0">
          ship
        </span>{" "}
        <span data-rh-word="true" data-rh-explicit="0">
          for
        </span>{" "}
        <span data-rh-word="true" data-rh-explicit="0">
          a
        </span>{" "}
        <span data-rh-word="true" data-rh-explicit="0">
          living.
        </span>
      </h2>
      <div className="flex gap-8">
        <button type="button" aria-label="Previous testimonial" className="inline-flex size-40 cursor-pointer items-center justify-center bg-surface text-foreground transition-[background-color,scale] duration-200 ease-(--ease-expo-out) hover:bg-surface/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/60 active:scale-90">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" className="size-16">
            <path d="M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z" />
          
        </svg>
      </button>
      <button type="button" aria-label="Next testimonial" className="inline-flex size-40 cursor-pointer items-center justify-center bg-surface text-foreground transition-[background-color,scale] duration-200 ease-(--ease-expo-out) hover:bg-surface/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/60 active:scale-90">
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" className="size-16">
          <path d="M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z" />
        
      </svg>
    </button>
  </div>
</div>
<figure className="col-span-12 flex flex-col gap-32 lg:col-span-8 lg:col-start-5" aria-live="polite">
  <blockquote className="grid">
    <p className="text-h3 w-full !font-normal text-wrap [grid-area:1/1]">
      <span aria-hidden="true" className="hidden w-[4em] lg:inline-block">
      </span>
      Beautifully crafted animations I can refactor into my own builds in minutes, instead of spending hours writing GSAP from scratch. You can tell Annnimate is made with real care. It&#x27;s a joy to work with.
    </p>
    <p className="text-h3 w-full !font-normal text-wrap [grid-area:1/1]">
      <span aria-hidden="true" className="hidden w-[4em] lg:inline-block">
      </span>
      I&#x27;m a big fan of what the guys have built with Annnimate. The level of craft is really impressive, and I love how easy they&#x27;ve made it to bring that quality of interaction into the things we&#x27;re building.
    </p>
    <p className="text-h3 w-full !font-normal text-wrap [grid-area:1/1]">
      <span aria-hidden="true" className="hidden w-[4em] lg:inline-block">
      </span>
      Annnimate makes it easier to work with animations without overcomplicating the setup. The library is broad, the tool is well built, and the animations are smooth and well crafted. I especially like the React integration, it fits naturally into how I usually build things.
    </p>
  </blockquote>
  <div className="flex items-center gap-16">
    <div className="relative size-56 shrink-0 overflow-hidden">
      <img src="/imgs/kyle_avatar.avif" alt="" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
      <img src="/imgs/matt_thompson_avatar.avif" alt="" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
      <img src="/imgs/edoardo_avatar.avif" alt="" className="absolute inset-0 object-cover" style={{ "width": "100%", "height": "100%" }} />
    </div>
    <div className="flex flex-col">
      <div className="grid overflow-hidden">
        <p className="text-body font-medium [grid-area:1/1]">
          Kyle Craven
        </p>
        <p className="text-body font-medium [grid-area:1/1]">
          Matt Thompson
        </p>
        <p className="text-body font-medium [grid-area:1/1]">
          Edoardo Lunardi
        </p>
      </div>
      <div className="grid overflow-hidden">
        <p className="text-body-sm text-foreground-muted [grid-area:1/1]">
          Founder, OMMO
        </p>
        <p className="text-body-sm text-foreground-muted [grid-area:1/1]">
          Chief Creative Officer, MakeReign
        </p>
        <p className="text-body-sm text-foreground-muted [grid-area:1/1]">
          Award-winning Senior Frontend Developer
        </p>
      </div>
    </div>
    <div className="ml-auto grid">
      <a href="https://ommo.studio/" target="_blank" rel="noopener" aria-label="OMMO" className="flex items-center justify-end text-foreground-muted transition-colors duration-300 ease-(--ease-expo-out) [grid-area:1/1] hover:text-foreground">
        <svg className="h-16 w-auto" viewBox="0 0 200 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M188.392 23.2585C186.373 23.2585 184.494 22.7257 182.756 21.6602C181.018 20.5948 179.63 19.1788 178.592 17.4123C177.583 15.6178 177.078 13.6831 177.078 11.6082C177.078 9.53331 177.597 7.61263 178.634 5.84616C179.672 4.05166 181.06 2.63568 182.798 1.59823C184.565 0.532744 186.485 0 188.56 0C190.635 0 192.542 0.532744 194.28 1.59823C196.047 2.63568 197.435 4.05166 198.444 5.84616C199.481 7.61263 200 9.53331 200 11.6082C200 13.7392 199.481 15.7019 198.444 17.4964C197.435 19.2629 196.033 20.6649 194.238 21.7023C192.472 22.7397 190.523 23.2585 188.392 23.2585ZM188.686 20.4826C190.2 20.4826 191.588 20.0901 192.85 19.305C194.14 18.4918 195.163 17.4123 195.92 16.0664C196.677 14.6925 197.056 13.2064 197.056 11.6082C197.056 10.01 196.677 8.53792 195.92 7.19204C195.163 5.81812 194.126 4.73862 192.808 3.95352C191.518 3.14038 190.102 2.73382 188.56 2.73382C187.018 2.73382 185.602 3.14038 184.312 3.95352C183.022 4.73862 181.985 5.81812 181.2 7.19204C180.443 8.53792 180.064 10.01 180.064 11.6082C180.064 13.2345 180.443 14.7346 181.2 16.1085C181.957 17.4544 182.994 18.5199 184.312 19.305C185.63 20.0901 187.088 20.4826 188.686 20.4826ZM184.102 5.34146H188.518C190.144 5.34146 191.378 5.64989 192.219 6.26675C193.06 6.85557 193.481 7.72478 193.481 8.87439C193.481 9.57537 193.257 10.2062 192.808 10.767C192.359 11.2998 191.799 11.6783 191.126 11.9026C191.799 12.0428 192.317 12.3512 192.682 12.8279C193.046 13.3046 193.229 14.0196 193.229 14.9729V17.7488H190.2V14.9729C190.2 14.3 190.046 13.8093 189.738 13.5008C189.457 13.1924 188.967 13.0382 188.266 13.0382H187.046V17.7488H184.102V5.34146ZM188.434 10.6409C189.135 10.6409 189.654 10.5287 189.99 10.3044C190.355 10.052 190.537 9.65949 190.537 9.12674C190.537 8.67812 190.355 8.34165 189.99 8.11733C189.654 7.89302 189.149 7.78086 188.476 7.78086H187.046V10.6409H188.434Z" />
        
        <path d="M156.091 39.2387C152.573 39.2387 149.427 38.4745 146.655 36.9462C143.918 35.3823 141.75 33.1254 140.15 30.1754C138.587 27.2254 137.805 23.7067 137.805 19.6193C137.805 15.7097 138.587 12.2799 140.15 9.32985C141.75 6.3443 143.936 4.05182 146.708 2.45242C149.48 0.817473 152.608 0 156.091 0C159.574 0 162.702 0.817473 165.474 2.45242C168.282 4.08736 170.486 6.39761 172.085 9.38316C173.72 12.3332 174.538 15.7452 174.538 19.6193C174.538 23.6712 173.738 27.1899 172.139 30.1754C170.539 33.1254 168.336 35.3823 165.528 36.9462C162.755 38.4745 159.61 39.2387 156.091 39.2387ZM156.091 33.3209C158.295 33.3209 160.25 32.7878 161.956 31.7215C163.662 30.6552 164.977 29.0914 165.901 27.0299C166.861 24.9685 167.34 22.4983 167.34 19.6193C167.34 16.8826 166.861 14.4835 165.901 12.422C164.977 10.325 163.662 8.72563 161.956 7.62382C160.25 6.48647 158.295 5.91779 156.091 5.91779C153.888 5.91779 151.951 6.4687 150.28 7.57051C148.61 8.67232 147.312 10.2717 146.388 12.3687C145.464 14.4302 145.002 16.847 145.002 19.6193C145.002 22.4627 145.464 24.9151 146.388 26.9766C147.312 29.0381 148.61 30.6197 150.28 31.7215C151.951 32.7878 153.888 33.3209 156.091 33.3209Z" />
      
      <path d="M90.5649 0.959656H101.707L111.197 27.9363C111.659 29.3224 111.979 30.4598 112.157 31.3483C112.228 31.1351 112.281 30.9218 112.317 30.7085C112.423 30.282 112.53 29.8378 112.637 29.3757C112.779 28.9137 112.939 28.4338 113.117 27.9363L122.233 0.959656H133.269V38.2791H126.552V13.1684C126.552 10.6805 126.587 8.90336 126.658 7.83709L116.422 38.2791H107.892L97.0692 7.83709C97.1758 9.47203 97.2291 11.2491 97.2291 13.1684V38.2791H90.5649V0.959656Z" />
    
    <path d="M41.2461 0.959656H52.3886L61.8784 27.9363C62.3404 29.3224 62.6603 30.4598 62.838 31.3483C62.9091 31.1351 62.9624 30.9218 62.998 30.7085C63.1046 30.282 63.2112 29.8378 63.3179 29.3757C63.46 28.9137 63.62 28.4338 63.7977 27.9363L72.9143 0.959656H83.9502V38.2791H77.2327V13.1684C77.2327 10.6805 77.2682 8.90336 77.3393 7.83709L67.1031 38.2791H58.573L47.7503 7.83709C47.857 9.47203 47.9103 11.2491 47.9103 13.1684V38.2791H41.2461V0.959656Z" />
  
  <path d="M18.2865 39.2387C14.7678 39.2387 11.6223 38.4745 8.85003 36.9462C6.11328 35.3823 3.9452 33.1254 2.34579 30.1754C0.781933 27.2254 0 23.7067 0 19.6193C0 15.7097 0.781933 12.2799 2.34579 9.32985C3.9452 6.3443 6.13105 4.05182 8.90335 2.45242C11.6756 0.817473 14.8034 0 18.2865 0C21.7697 0 24.8974 0.817473 27.6697 2.45242C30.4775 4.08736 32.6811 6.39761 34.2805 9.38316C35.9155 12.3332 36.733 15.7452 36.733 19.6193C36.733 23.6712 35.9333 27.1899 34.3339 30.1754C32.7345 33.1254 30.5308 35.3823 27.723 36.9462C24.9507 38.4745 21.8052 39.2387 18.2865 39.2387ZM18.2865 33.3209C20.4901 33.3209 22.445 32.7878 24.151 31.7215C25.857 30.6552 27.1721 29.0914 28.0962 27.0299C29.0558 24.9685 29.5356 22.4983 29.5356 19.6193C29.5356 16.8826 29.0558 14.4835 28.0962 12.422C27.1721 10.325 25.857 8.72563 24.151 7.62382C22.445 6.48647 20.4901 5.91779 18.2865 5.91779C16.0829 5.91779 14.1458 6.4687 12.4753 7.57051C10.8049 8.67232 9.50757 10.2717 8.58347 12.3687C7.65938 14.4302 7.19732 16.847 7.19732 19.6193C7.19732 22.4627 7.65938 24.9151 8.58347 26.9766C9.50757 29.0381 10.8049 30.6197 12.4753 31.7215C14.1458 32.7878 16.0829 33.3209 18.2865 33.3209Z" />

</svg>
</a>
<a href="https://makereign.com/" target="_blank" rel="noopener" aria-label="MakeReign" className="flex items-center justify-end text-foreground-muted transition-colors duration-300 ease-(--ease-expo-out) [grid-area:1/1] hover:text-foreground">
  <svg className="h-20 w-auto" viewBox="0 0 115 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M106.84 4.29a3.7 3.7 0 0 1 1.95-3.27c.6-.34 1.25-.51 1.95-.51a3.92 3.92 0 0 1 3.39 1.87 3.65 3.65 0 0 1 0 3.81 3.88 3.88 0 0 1-3.4 1.86 3.88 3.88 0 0 1-3.37-1.85 3.62 3.62 0 0 1-.52-1.91Zm6.83 0a2.87 2.87 0 0 0-1.45-2.54 2.9 2.9 0 0 0-1.48-.38 2.84 2.84 0 0 0-2.51 1.45 2.9 2.9 0 0 0-.39 1.48 2.87 2.87 0 0 0 2.9 2.9 2.9 2.9 0 0 0 2.93-2.91Zm-2.79-2.02c.48 0 .87.13 1.16.37.3.25.44.57.44.98a1.23 1.23 0 0 1-.76 1.16l.81 1.48h-1.1l-.7-1.26h-.47v1.26h-1V2.27h1.62Zm-.61 1.9h.56c.19 0 .33-.05.44-.15.11-.1.17-.23.17-.4s-.05-.3-.16-.4c-.1-.1-.25-.14-.45-.14h-.56v1.08ZM.52.6v14.99h3.06V5.55l3.9 10.04h2.6l3.9-10.04v10.04h3.07V.6H12.9l-4.02 11L4.73.6H.52ZM27.37 5.48a5.62 5.62 0 0 0-3.6-1.03c-1.5 0-2.67.33-3.57.95-.9.62-1.42 1.5-1.5 2.6h2.91c.06-.4.28-.72.64-.98.37-.23.84-.36 1.42-.36.6 0 1.09.15 1.45.43.37.3.56.68.56 1.18v.55h-2.16c-1.67 0-2.94.32-3.8.94a3.18 3.18 0 0 0-1.28 2.7c0 1.03.34 1.84 1.07 2.4.73.58 1.7.86 2.91.86.73 0 1.37-.13 1.9-.39.54-.26 1.02-.62 1.44-1.13l.24 1.39h2.66V8.44c0-1.29-.43-2.27-1.29-2.96Zm-2.4 7.39c-.47.45-1.09.66-1.86.66-.52 0-.9-.1-1.2-.34-.3-.21-.43-.53-.43-.92 0-.45.17-.8.52-1.05.34-.26.83-.38 1.47-.38h2.2v.2a2.56 2.56 0 0 1-.7 1.83ZM30.06.6v14.99h3.01V12.9l1.65-1.78 2.79 4.46H41l-4.14-6.7 3.92-4.3H37.4l-4.33 4.68V.6h-3.01Z" />
  
  <path d="M41.06 7.13a6.05 6.05 0 0 0-.69 2.98c0 1.13.24 2.12.71 2.97.47.86 1.16 1.5 2.06 1.95.9.47 1.95.69 3.19.69.94 0 1.77-.15 2.5-.5.73-.34 1.3-.79 1.76-1.39.43-.58.7-1.24.83-1.97h-2.97c-.13.52-.41.92-.82 1.18-.4.26-.92.39-1.52.39-.77 0-1.39-.22-1.82-.69a2.87 2.87 0 0 1-.77-1.88v-.09h7.99c.04-.3.09-.64.09-1.03-.03-1.07-.28-1.99-.75-2.78a4.74 4.74 0 0 0-2-1.84 6.44 6.44 0 0 0-2.93-.67 5.8 5.8 0 0 0-2.91.71 4.93 4.93 0 0 0-1.95 1.97Zm7.52 1.67h-5a2.3 2.3 0 0 1 .8-1.52c.45-.38 1-.58 1.67-.58.68 0 1.24.2 1.7.56.44.36.72.88.83 1.54ZM59.08.6h-6.1v14.99h3.2v-5.03h2.73l2.5 5.03h3.56L62 9.8c.8-.39 1.42-.94 1.89-1.67.45-.73.68-1.59.68-2.55 0-.99-.23-1.86-.68-2.63a4.65 4.65 0 0 0-1.95-1.74A6.5 6.5 0 0 0 59.08.6Zm-2.9 7.28v-4.6h2.64c.75 0 1.35.21 1.8.62.45.43.69.98.69 1.69 0 .7-.24 1.26-.69 1.67-.45.43-1.05.62-1.8.62H56.2ZM65.75 7.13a6.05 6.05 0 0 0-.68 2.98c0 1.13.23 2.12.7 2.97.48.86 1.16 1.5 2.06 1.95.9.47 1.95.69 3.2.69.93 0 1.77-.15 2.5-.5.72-.34 1.3-.79 1.75-1.39.43-.58.7-1.24.84-1.97h-2.98c-.13.52-.4.92-.81 1.18-.4.26-.92.39-1.52.39-.77 0-1.4-.22-1.82-.69a2.87 2.87 0 0 1-.77-1.88v-.09h7.98a5.56 5.56 0 0 0-.66-3.81 4.74 4.74 0 0 0-2-1.84 6.44 6.44 0 0 0-2.93-.67 5.8 5.8 0 0 0-2.9.71 4.93 4.93 0 0 0-1.96 1.97Zm7.52 1.67h-4.99a2.3 2.3 0 0 1 .8-1.52c.44-.38 1-.58 1.66-.58.69 0 1.24.2 1.7.56.44.36.72.88.83 1.54ZM80.2.5c-.34-.33-.75-.5-1.24-.5-.52 0-.92.17-1.27.5-.34.31-.49.72-.49 1.2s.15.9.5 1.21c.34.34.74.5 1.26.5.49 0 .9-.16 1.24-.5.32-.32.5-.73.5-1.22 0-.47-.18-.88-.5-1.2Zm-2.76 4.08v11h3.02v-11h-3.02ZM93.06 4.58h-2.65l-.26 1.52a4.1 4.1 0 0 0-3.43-1.67 4.84 4.84 0 0 0-4.45 2.63 6.4 6.4 0 0 0-.64 2.92c0 1.11.21 2.1.64 2.93a4.86 4.86 0 0 0 4.43 2.61c1.46 0 2.6-.49 3.4-1.52v1.16c0 .86-.23 1.48-.7 1.9-.47.43-1.13.65-2 .65-.68 0-1.23-.13-1.66-.43-.43-.28-.7-.68-.84-1.22h-3.04a3.6 3.6 0 0 0 1.55 2.91c.94.69 2.2 1.03 3.76 1.03 2.02 0 3.5-.43 4.46-1.28.94-.86 1.43-2 1.43-3.45V4.58Zm-3.7 7.67c-.5.58-1.14.85-1.95.85s-1.48-.27-1.97-.85c-.5-.56-.73-1.3-.73-2.25 0-.92.24-1.67.73-2.25.5-.58 1.16-.88 1.97-.88s1.46.3 1.95.88c.47.6.73 1.35.73 2.27 0 .92-.26 1.67-.73 2.23ZM104.15 5.65a4.42 4.42 0 0 0-3.17-1.2 4.6 4.6 0 0 0-2.01.41c-.56.26-1 .62-1.4 1.1l-.27-1.38h-2.64v11h3.02V9.97c0-.95.22-1.7.65-2.23.42-.51 1.02-.8 1.82-.8 1.47 0 2.22.97 2.22 2.86v5.8h3.02V9.6c0-1.84-.43-3.14-1.24-3.96Z" />

</svg>
</a>
</div>
</div>
</figure>
</div>
</section>

    </>
  );
}
