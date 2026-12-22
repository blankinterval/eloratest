# Theme

## Part 1: Compact token summary

**Colours (tailwind.config.js `theme.extend.colors`)**
- espresso `#161311` (near-black; text, dark sections, header bg when scrolled)
- umber `#231e1a` (trust bar)
- soot `#282421`
- travertine `#f3efe6` (main light section bg)
- sand `#e7e0d3` (image wells, secondary bg)
- gold `#c8a45d` (accent: labels, rules, primary button bg, chips). On light bg the site uses dark gold `#7a5c1f` for text.
- cream `#faf7f2` (light bg, text on dark)
- WhatsApp green `#25D366`; success `#0f7a3f`; error red-700 `#b91c1c`
- Opacity variants used heavily: espresso/10..80, cream/35..90, gold/10..85

**Type**
- Playfair Display 400-900 + italic (headings, prices, italic gold accent phrases)
- Montserrat 100-900 (body, buttons, labels; labels are 10-11px uppercase with 0.08-0.4em tracking)
- Great Vibes (script accent, loaded late, below the fold)
- Sizes in use: 8, 9, 10, 10.5, 11, 12 (xs), 13, 14 (sm), 16 (base), 18, 20, 24, 30, 36, 48, 60px + hero `min(22vw,20vh)`

**Radius**: rounded-full (pill buttons, chips), rounded-2xl 16px (photo cards), rounded-xl 12px, rounded-lg 8px
**Shadows**: Tailwind shadow-sm/md/lg/xl/2xl + drop-shadow; gold glow on CTA
**Breakpoints**: Tailwind sm 640, md 768, lg 1024, xl 1280, 2xl 1536; custom `portrait-hero` (max-aspect-ratio 9/10), `wide-hero` (inverse), `short-land` (landscape phones)
**Motion**: `.reveal` fade-and-rise on most sections; scroll-pinned 8-hour rail in #infusion; magnifying lens over ingredient table in #herbarium; add-to-bag morphs into a - 1 + stepper
**Layout**: max-w-[1700px] container, 12-col grid, hairline section borders (`line-b`, `line-b-light`), header 84px desktop

## Part 2: Raw sources

### tailwind.config.js

```js
/** Tailwind setup for elorabyrabi.store (Tailwind v3.4.17) */
module.exports = {
  content: {
    files: ['./index.html'],
    // The built CSS lives inside index.html (<style id="tailwind">). Ignore it when scanning for classes,
    // so each rebuild only reflects the classes actually used in the page.
    transform: { html: (content) => content.replace(/<style id="tailwind">[\s\S]*?<\/style>/, '') }
  },
  theme: {
    extend: {
      colors: {
        espresso: '#161311',
        umber: '#231e1a',
        soot: '#282421',
        travertine: '#f3efe6',
        sand: '#e7e0d3',
        gold: '#c8a45d',
        cream: '#faf7f2'
      },
      opacity: { '12': '0.12' },   // lets border-espresso/12 work
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        montserrat: ['"Montserrat"', 'sans-serif'],
        greatvibes: ['"Great Vibes"', 'cursive']
      },
      screens: {
        'portrait-hero': { raw: '(max-aspect-ratio: 9/10)' },
        'wide-hero':     { raw: 'not all and (max-aspect-ratio: 9/10)' },
        'short-land':    { raw: '(min-aspect-ratio: 9/10) and (max-height: 640px) and (max-width: 1023px)' }
      }
    }
  }
}

```

### input.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Tailwind v3 cannot make a translucent currentColor border (border-current/25 and /50), so they are defined here. */
@layer utilities {
  .border-current\/25 { border-color: color-mix(in srgb, currentColor 25%, transparent); }
  .border-current\/50 { border-color: color-mix(in srgb, currentColor 50%, transparent); }
}

```

### Custom CSS (`index.html:113:647`)

```css
    <style>
        /* Self-hosted fonts (latin subset), replaces Google Fonts */
        @font-face { font-family: "Montserrat"; font-style: normal; font-weight: 100 900; font-display: swap; src: url("fonts/montserrat.woff2") format("woff2"); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
        @font-face { font-family: "Playfair Display"; font-style: normal; font-weight: 400 900; font-display: swap; src: url("fonts/playfair-display.woff2") format("woff2"); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
        @font-face { font-family: "Playfair Display"; font-style: italic; font-weight: 400 900; font-display: swap; src: url("fonts/playfair-display-italic.woff2") format("woff2"); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
        /* Delivery fields: 16px text so iPhone Safari doesn't zoom in on tap (it zooms any field under 16px and never zooms back out) */
        .bag-input { font-size: 16px; line-height: 1.25rem; }
        /* Price breakdown in the Total card (opened with the arrow beside the price) */
        #bag-breakdown-btn .bd-chev { transition: transform .2s ease; }
        #bag-breakdown-btn[aria-expanded="true"] .bd-chev { transform: rotate(180deg); }
        #bag-breakdown-btn:focus-visible { outline: none; }
        #bag-breakdown-btn:focus-visible .bd-ring { box-shadow: 0 0 0 2px #c8a45d; }
        .bd-line { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; line-height: 1.35; padding: 3px 0; color: rgba(22,19,17,.8); }
        .bd-line span:last-child { font-weight: 600; white-space: nowrap; }
        .bd-line.bd-save { color: #0f7a3f; }
        /* Small phones: a slightly smaller total so the note, price and arrow share one row */
        @media (max-width: 399px) { #bag-total { font-size: 26px !important; } #bag-total-row { padding-left: 16px !important; padding-right: 16px !important; } }
        /* Great Vibes (script accent, below the fold only) is added after page load, see "late-font" script */

        /* Inline SVG icons (Font Awesome Free 6.5.1 shapes, CC BY 4.0, fontawesome.com). Sized like the icon font: 1em tall, sits on the text baseline */
        /* Box = one line tall, icon placed where the icon font drew it: 1em glyph, baseline 0.875em from its top */
        .ic-w { display: inline-flex; align-items: center; height: 1lh; font-style: normal; line-height: 1; vertical-align: baseline; }
        .ic-w::after { content: "x"; font-size: 0.01px; line-height: 0; color: transparent; } /* carries the letter-spacing the icon font used to get */
        .ic { flex: none; height: 1em; margin-bottom: 0.25em; transform: translateY(0.125em); overflow: visible; fill: currentColor; }

        /* Critical FOUC Prevention & Mutually Exclusive Aspect-Ratio Routing */
        .hidden { display: none; }
        @media (max-aspect-ratio: 9/10) {
            .portrait-hero\:flex { display: flex !important; }
            .wide-hero\:flex { display: none !important; }
        }
        @media not all and (max-aspect-ratio: 9/10) {
            .wide-hero\:flex { display: flex !important; }
            .portrait-hero\:flex { display: none !important; }
        }

        /* overflow-x: clip preserves position: sticky across all browsers */
        body { 
            background-color: #f3efe6; 
            color: #161311; 
            overflow-x: clip;
            -webkit-tap-highlight-color: transparent;
        }
        
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #f3efe6; }
        ::-webkit-scrollbar-thumb { background: #c8a45d; }

        /* Hide scrollbars on mobile horizontal swipe ribbons */
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        /* Exposed 1px Architectural Hairlines */
        .line-b { border-bottom: 1px solid rgba(22, 19, 17, 0.12); }
        .line-t { border-top: 1px solid rgba(22, 19, 17, 0.12); }
        .line-r { border-right: 1px solid rgba(22, 19, 17, 0.12); }
        .line-l { border-left: 1px solid rgba(22, 19, 17, 0.12); }

        .line-b-light { border-bottom: 1px solid rgba(250, 247, 242, 0.14); }
        .line-t-light { border-top: 1px solid rgba(250, 247, 242, 0.14); }
        .line-r-light { border-right: 1px solid rgba(250, 247, 242, 0.14); }

        /* Smooth Editorial Reveal */
        .reveal { 
            opacity: 0; 
            transform: translateY(24px); 
            transition: opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), transform 0.85s cubic-bezier(0.16, 1, 0.3, 1); 
            will-change: opacity, transform;
        }
        .reveal.active { 
            opacity: 1; 
            transform: translateY(0); 
        }

        /* Hydraulic Smooth Accordions (450ms cubic-bezier) */
        .acc-body {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
            opacity: 0;
        }
        .acc-item.open .acc-body {
            grid-template-rows: 1fr;
            opacity: 1;
        }
        .acc-icon {
            pointer-events: none;
        }
        .acc-item.open .acc-icon {
            transform: rotate(45deg);
        }

        /* ===================================================================
           V6 FINALIZED 8-HOUR RAIL STYLES
           Horizontal Rail on Mobile (< 900px) | Vertical Rail on Desktop (>= 900px)
           =================================================================== */
        #infusion {
            --bg: #161311;
            --umber: #231e1a;
            --fg: #faf7f2;
            --mut: rgba(250, 247, 242, 0.68);
            --gold: #c8a45d;
            --line: rgba(250, 247, 242, 0.16);
            --bar: 56px;
        }
        #infusion .pinned-track {
            height: 240svh;
            position: relative;
            max-width: 1280px;
            margin: 0 auto;
        }
        #infusion .pinned-sticky {
            position: sticky;
            top: var(--bar);
            height: calc(100svh - var(--bar));
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 38px;
            padding: 16px 0 32px;
        }
        #infusion .inf-glow {
            position: absolute;
            left: -120px;
            top: 50%;
            transform: translateY(-50%);
            width: 380px;
            height: 380px;
            border-radius: 50%;
            filter: blur(85px);
            pointer-events: none;
            opacity: 0.22;
            transition: background 0.8s ease, opacity 0.8s ease;
            background: radial-gradient(circle, #c8a45d 0%, transparent 70%);
            z-index: 0;
        }
        #infusion .rail-box {
            position: relative;
            z-index: 2;
            display: flex;
            flex-direction: column;
            gap: 20px;
            padding-bottom: 32px;
            border-bottom: 1px solid var(--line);
        }
        #infusion .read {
            order: -1;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            line-height: 1.25;
        }
        #infusion .read-left {
            display: flex;
            align-items: baseline;
            gap: 10px;
        }
        #infusion .read b {
            font: 400 clamp(1.85rem, 5vw, 2.3rem) "Playfair Display", Georgia, serif;
            font-variant-numeric: tabular-nums;
            line-height: 1;
            color: var(--fg);
        }
        #infusion .read span {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.15em;
            color: var(--mut);
        }
        #infusion .read .rc {
            border: 1px solid rgba(200, 164, 93, 0.35);
            background: rgba(200, 164, 93, 0.08);
            border-radius: 99px;
            padding: 4px 13px;
            color: var(--gold);
            font-weight: 600;
            font-size: 11px;
            letter-spacing: 0.1em;
        }
        #infusion .rail {
            position: relative;
            height: 58px;
            margin: 4px 18px 0;
            user-select: none;
        }
        #infusion .rl {
            position: absolute;
            left: 0;
            right: 0;
            top: 17px;
            height: 2px;
            background: var(--line);
            border-radius: 2px;
        }
        #infusion .rl i {
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: calc(var(--p, 0) * 100%);
            background: var(--gold);
            border-radius: 2px;
            box-shadow: 0 0 10px rgba(200, 164, 93, 0.5);
        }
        #infusion .hd {
            position: absolute;
            z-index: 1;
            top: 18px;
            left: calc(var(--p, 0) * 100%);
            width: 14px;
            height: 14px;
            margin: -7px 0 0 -7px;
            border-radius: 50%;
            background: var(--gold);
            box-shadow: 0 0 14px var(--gold);
            pointer-events: none;
        }
        #infusion .rn {
            position: absolute;
            z-index: 2;
            top: 0;
            left: var(--at);
            transform: translateX(-50%);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 7px;
            background: none;
            border: 0;
            color: var(--mut);
            cursor: pointer;
            font-weight: 600;
            font-size: 13px;
            text-align: center;
            transition: color 0.3s;
        }
        #infusion .rn b {
            display: grid;
            place-items: center;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: var(--bg);
            border: 1.5px solid var(--line);
            font: 400 14px "Playfair Display", Georgia, serif;
            color: var(--fg);
            transition: 0.3s;
        }
        #infusion .rn.l b { border-color: var(--gold); }
        #infusion .rn.on b { background: var(--gold); border-color: var(--gold); color: var(--bg); }
        #infusion .rn.on { color: var(--fg); }
        #infusion .rn span { display: flex; flex-direction: column; align-items: center; }
        #infusion .rn strong { display: none; font-weight: 600; font-size: 13.5px; }
        #infusion .rn small {
            display: block;
            font-weight: 600;
            font-size: 10px;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            white-space: nowrap;
        }
        #infusion .rn.on small { color: var(--gold); }

        #infusion .pinned-stage {
            position: relative;
            z-index: 2;
            display: grid;
            grid-template-areas: "card";
            align-items: start;
            padding-top: 6px;
        }
        #infusion .pinned-card {
            grid-area: card;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
            gap: 12px;
            opacity: 0;
            transform: translateY(14px);
            pointer-events: none;
            transition: opacity 0.42s ease, transform 0.42s cubic-bezier(0.16, 1, 0.3, 1);
        }
        #infusion .pinned-card.on {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
        }
        #infusion .step-tag {
            font-weight: 600;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.22em;
            color: var(--gold);
        }
        #infusion .step-title {
            font-family: "Playfair Display", Georgia, serif;
            font-weight: 400;
            font-size: clamp(1.7rem, 4.2vw, 2.5rem);
            line-height: 1.15;
            color: var(--fg);
        }
        #infusion .step-desc {
            color: var(--mut);
            max-width: 44ch;
            font-size: 14.5px;
            line-height: 1.7;
        }
        #infusion .chips {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
            margin-top: 4px;
        }
        #infusion .chips i {
            font-style: normal;
            font-weight: 600;
            font-size: 11px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            border: 1px solid var(--gold);
            color: var(--gold);
            border-radius: 99px;
            padding: 5px 14px;
        }

        @media (min-width: 900px) {
            #infusion { --bar: 76px; }
            #infusion .pinned-track { height: 260svh; }
            #infusion .pinned-sticky {
                display: grid;
                grid-template-columns: 5fr 7fr;
                align-items: center;
                gap: 64px;
                padding: 0;
            }
            #infusion .inf-glow {
                width: 480px;
                height: 480px;
                left: -80px;
            }
            #infusion .rail-box {
                border-bottom: 0;
                padding-bottom: 0;
                align-items: center;
                gap: 18px;
            }
            #infusion .read {
                order: 2;
                justify-content: center;
                gap: 12px;
                padding-top: 6px;
            }
            #infusion .rail {
                height: min(44svh, 310px);
                width: 290px;
                margin: 18px auto;
            }
            #infusion .rl {
                left: 18px;
                right: auto;
                top: 0;
                bottom: 0;
                width: 2px;
                height: auto;
            }
            #infusion .rl i {
                width: 100%;
                height: calc(var(--p, 0) * 100%);
            }
            #infusion .hd {
                left: 19px;
                top: calc(var(--p, 0) * 100%);
            }
            #infusion .rn {
                left: 0;
                top: var(--at);
                transform: translateY(-50%);
                flex-direction: row;
                gap: 14px;
                text-align: left;
            }
            #infusion .rn span { align-items: flex-start; }
            #infusion .rn strong { display: block; }
            #infusion .rn small {
                font-weight: 400;
                font-size: 11px;
                letter-spacing: 0.06em;
                margin-top: 1px;
            }
            #infusion .pinned-stage {
                align-items: center;
                min-height: 280px;
                border-left: 1px solid var(--line);
                padding-left: 56px;
                padding-top: 0;
            }
        }

        /* Ingredients Panning Lens Transition (900ms silky camera glide + GPU layer) */
        .specimen-photo {
            transform-origin: 50% 50%;
            transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
            will-change: transform;
            backface-visibility: hidden;
            -webkit-backface-visibility: hidden;
            image-rendering: -webkit-optimize-contrast;
        }

        /* Subpixel-proof alpha fade on the Portrait Hero image + gradient overlay so a seam line can never appear */
        .hero-img-mask {
            -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 72%, transparent 98%);
            mask-image: linear-gradient(to bottom, #000 0%, #000 72%, transparent 98%);
        }
        .hero-portrait-fade {
            background: linear-gradient(
                to bottom,
                rgba(22, 19, 17, 0.55) 0%,
                rgba(22, 19, 17, 0) 32%,
                rgba(22, 19, 17, 0.48) 65%,
                rgba(22, 19, 17, 0.88) 83%,
                #161311 94%,
                #161311 100%
            );
        }

        /* Trims thin top/bottom letterbox bars on 9:16 review thumbnails */
        .review-thumb-crop {
            object-fit: cover;
            object-position: center 50%;
            transform: scale(1.08);
        }

        /* Below-the-fold rendering optimization for mobile devices */
        #herbarium, #patronage, #faq {
            content-visibility: auto;
            contain-intrinsic-size: auto 700px;
        }

        /* Drawer paint containment & dynamic viewport height for mobile keyboards */
        #mobile-drawer, #bag-drawer {
            contain: layout paint;
            height: 100vh;
            height: 100dvh;
        }

        /* Pill Hover Transitions */
        .glass-pill {
            background: rgba(22, 19, 17, 0.25);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(250, 247, 242, 0.45);
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .glass-pill:hover {
            background: #faf7f2;
            color: #161311;
            border-color: #faf7f2;
        }

        /* Tactile Button Micro-Interactions & Badge Pulse */
        button:active:not(:disabled), a.rounded-full:active {
            transform: scale(0.97);
        }
        @keyframes bagPulse {
            0% { transform: scale(1); }
            40% { transform: scale(1.28); }
            100% { transform: scale(1); }
        }
        .bag-bump {
            display: inline-block;
            animation: bagPulse 0.38s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Fly-to-Bag Floating Thumbnail Token */
        .fly-to-bag-token {
            position: fixed;
            z-index: 70;
            width: 44px;
            height: 44px;
            border-radius: 9999px;
            border: 2px solid #c8a45d;
            box-shadow: 0 12px 28px rgba(22, 19, 17, 0.38), 0 0 0 3px rgba(200, 164, 93, 0.22);
            object-fit: cover;
            pointer-events: none;
            will-change: transform, opacity;
        }

        html { scroll-padding-top: 84px; }
        :focus-visible { outline: 2px solid #c8a45d; outline-offset: 3px; }
        #mobile-herb-pills, #ing-lens-stage { touch-action: pan-y; }
        @media (max-width: 639px) { body .text-xs { font-size: .875rem; line-height: 1.6; } }
        @media (max-width: 1023px) { body.has-bag-items footer { padding-bottom: 5.5rem; } }

        /* Contrast fixes: darker gold/green/greys on light surfaces */
        .bg-travertine .text-gold, .bg-cream .text-gold, .bg-sand\/70 .text-gold, .bg-sand\/40 .text-gold, header.bg-travertine\/95 .text-gold { color: #7a5c1f; }
        .bg-travertine .text-\[\#25D366\], .bg-cream .text-\[\#25D366\] { color: #0f7a3f; }
        body .text-espresso\/45, body .text-espresso\/50, body .text-espresso\/55 { color: rgba(22, 19, 17, .72); }
        body .text-espresso\/60, body .text-espresso\/65 { color: rgba(22, 19, 17, .78); }
        body .text-cream\/35, body .text-cream\/40, body .text-cream\/45, body .text-cream\/50 { color: rgba(250, 247, 242, .7); }
        .bg-espresso .text-gold, .bg-espresso\/75 .text-gold, .bg-espresso\/75.text-gold, .bg-espresso\/80 .text-gold, .bg-espresso\/60 .text-gold, .bg-umber .text-gold, .bg-umber\/95 .text-gold, .bg-umber\/75 .text-gold, .bg-soot .text-gold { color: #c8a45d; }
        .js-add-btn:hover .js-add-icon { color: #161311 !important; }
        #bag-drawer .bg-espresso .text-\[\#25D366\], #bag-drawer .bg-soot .text-\[\#25D366\] { color: #25D366; }
        
        /* ===== Product photo galleries (mobile snap-carousel + desktop crossfade stack) ===== */
        .pg-m { isolation: isolate; }
        .pg-track { display: flex; height: 100%; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
        .pg-track::-webkit-scrollbar { display: none; }
        .pg-track:focus-visible { outline-offset: -3px; }
        .pg-track > .pg-slide { flex: 0 0 100%; height: 100%; scroll-snap-align: center; scroll-snap-stop: always; }
        .pg-slide { position: relative; overflow: hidden; }
        .pg-slide > img { width: 100%; height: 100%; object-fit: cover; object-position: var(--op, center); }
        .pg-stack > .pg-slide { position: absolute; inset: 0; opacity: 0; pointer-events: none; transition: opacity .7s cubic-bezier(0.16, 1, 0.3, 1); }
        .pg-stack > .pg-slide.on { opacity: 1; pointer-events: auto; }
        @media (hover: hover) {
            .pg-slide > img { transition: transform 1.5s cubic-bezier(0.16, 1, 0.3, 1); }
            .pg-stage:hover .pg-slide > img { transform: scale(1.04); }
        }
        .pg-dots { position: absolute; left: 50%; bottom: 50px; transform: translateX(-50%); z-index: 2; display: flex; padding: 0 4px; border-radius: 99px; background: rgba(22, 19, 17, 0.45); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
        .pg-dot { width: 24px; height: 24px; display: grid; place-items: center; }
        .pg-dot::after { content: ""; width: 6px; height: 6px; border-radius: 99px; background: rgba(250, 247, 242, 0.6); transition: width .3s cubic-bezier(0.16, 1, 0.3, 1), background .3s; }
        .pg-dot[aria-current="true"]::after { width: 18px; background: #c8a45d; }
        .pg-dots-d { bottom: 104px; }
        .pg-arrow { position: absolute; top: 50%; z-index: 3; width: 44px; height: 44px; margin-top: -22px; border-radius: 99px; display: inline-flex; align-items: center; justify-content: center; color: #faf7f2; background: rgba(22, 19, 17, 0.3); border: 1px solid rgba(250, 247, 242, 0.45); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); transition: background .4s cubic-bezier(0.16, 1, 0.3, 1), color .4s, border-color .4s; }
        .pg-arrow:hover { background: #faf7f2; color: #161311; border-color: #faf7f2; }
        .pg-prev { left: 20px; }
        .pg-next { right: 20px; }
        @media (prefers-reduced-motion: reduce) {
            html { scroll-behavior: auto !important; }
            .reveal { opacity: 1 !important; transform: none !important; }
            #infusion .pinned-card { transition: none !important; }
            *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
        }
    </style>
```

### lite-fx (`index.html:651:663`)

```css
    <style id="lite-fx">
        /* Lighter effects, switched on by the page only for browsers that draw slowly (see "Lighter effects" in the script).
           Frosted-glass blur is the expensive part, so it's swapped for slightly darker solid colours. */
        html.lite-fx *, html.lite-fx *::before, html.lite-fx *::after { -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
        html.lite-fx #bag-overlay { background-color: rgba(22, 19, 17, 0.85); }
        html.lite-fx #review-lightbox { background-color: rgba(22, 19, 17, 0.93); }
        html.lite-fx #infusion .inf-glow { filter: none; }
        html.lite-fx .glass-pill:not(:hover), html.lite-fx .pg-arrow:not(:hover) { background-color: rgba(22, 19, 17, 0.5); }
        html.lite-fx .pg-dots { background-color: rgba(22, 19, 17, 0.6); }
        /* While a drawer is open on a PC, keep the fixed bars where they were when the scrollbar disappears */
        html.scroll-locked #atelier-header { width: auto; right: var(--sbw, 0px); }
        html.scroll-locked #mobile-buybar { right: var(--sbw, 0px); }
    </style>
```

### late-fixes (`index.html:665:916`)

```css
    <style id="late-fixes">
        /* Fix: Keep FAQ & "How to Use" + / x icons completely stationary on press and widen right-side click area */
        .acc-item > button,
        .acc-item > button:active:not(:disabled) {
            transform: none !important;
        }
        .acc-item > button {
            position: relative;
            width: calc(100% + 24px) !important;
            margin-left: -12px;
            margin-right: -12px;
            padding-left: 12px;
            padding-right: 12px;
        }
        .acc-item > button > span:last-child {
            width: 2.5rem !important;
            height: 2.5rem !important;
            margin-right: -0.25rem;
        }
        .acc-icon {
            display: inline-block;
            transform-origin: center center;
            backface-visibility: hidden;
        }

        /* 1. Polyfill utility classes used in HTML that are missing from static tailwind.min.css */
        .border-espresso\/12 { border-color: rgba(22, 19, 17, 0.12); }
        .border-current\/25 { border-color: color-mix(in srgb, currentColor 25%, transparent); }
        .border-current\/50 { border-color: color-mix(in srgb, currentColor 50%, transparent); }
        @media (min-width: 768px) {
            .md\:flex-col { flex-direction: column; }
            .md\:items-start { align-items: flex-start; }
            .md\:gap-0\.5 { gap: 0.125rem; }
        }

        /* 2. Prevent anchor scroll jumps to #herbarium, #patronage, #faq from landing off-target */
        #herbarium, #patronage, #faq {
            content-visibility: visible;
        }

        /* 3. Lock side-by-side product cards (768px - 1023px) so photos, titles, and price bars align */
        @media (min-width: 768px) and (max-width: 1023px) {
            #crown-mobile > div:first-child > div:first-child,
            #complexion-mobile > div:first-child > div:first-child {
                white-space: nowrap;
            }
            #crown-mobile h3,
            #complexion-mobile h3 {
                min-height: 3.75rem; /* Exact height of 2 lines of text-2xl leading-tight */
                align-items: flex-start;
            }
        }

        /* 4A. Switch #infusion rail to 2-column layout at 860px+ (includes 896px iPhone XS Max) */
        @media (min-width: 860px) and (max-width: 899px) {
            #infusion { --bar: 72px; }
            #infusion .pinned-track { height: 260svh; }
            #infusion .pinned-sticky {
                display: grid;
                grid-template-columns: 5fr 7fr;
                align-items: center;
                gap: 48px;
                padding: 0;
            }
            #infusion .rail-box {
                border-bottom: 0;
                padding-bottom: 0;
                align-items: center;
                gap: 18px;
            }
            #infusion .read {
                order: 2;
                justify-content: center;
                gap: 12px;
                padding-top: 6px;
            }
            #infusion .rail {
                height: min(44svh, 310px);
                width: 290px;
                margin: 18px auto;
            }
            #infusion .rl {
                left: 18px;
                right: auto;
                top: 0;
                bottom: 0;
                width: 2px;
                height: auto;
            }
            #infusion .rl i {
                width: 100%;
                height: calc(var(--p, 0) * 100%);
            }
            #infusion .hd {
                left: 19px;
                top: calc(var(--p, 0) * 100%);
            }
            #infusion .rn {
                left: 0;
                top: var(--at);
                transform: translateY(-50%);
                flex-direction: row;
                gap: 14px;
                text-align: left;
            }
            #infusion .rn span { align-items: flex-start; }
            #infusion .rn strong { display: block; }
            #infusion .rn small {
                font-weight: 400;
                font-size: 11px;
                letter-spacing: 0.06em;
                margin-top: 1px;
            }
            #infusion .pinned-stage {
                align-items: center;
                min-height: 240px;
                border-left: 1px solid var(--line);
                padding-left: 40px;
                padding-top: 0;
            }
        }

        /* 4B. Compact #infusion rail for all short-landscape viewports (matches short-land in tailwind.min.css) */
        @media (min-aspect-ratio: 9/10) and (max-height: 640px) and (max-width: 1023px) {
            #atelier-header {
                padding-top: 0.5rem !important;
                padding-bottom: 0.5rem !important;
            }
            #infusion {
                --bar: 58px;
            }
            #infusion .pinned-sticky {
                display: grid;
                grid-template-columns: 5fr 7fr;
                align-items: center;
                gap: 28px;
                padding: 8px 0;
            }
            #infusion .rail-box {
                border-bottom: 0;
                padding-bottom: 0;
                align-items: center;
                gap: 10px;
            }
            #infusion .read {
                order: 2;
                justify-content: center;
                gap: 10px;
                padding-top: 2px;
            }
            #infusion .read b {
                font-size: 1.45rem;
            }
            #infusion .rail {
                height: min(52svh, 210px);
                width: 250px;
                margin: 6px auto;
            }
            #infusion .rl {
                left: 15px;
                right: auto;
                top: 0;
                bottom: 0;
                width: 2px;
                height: auto;
            }
            #infusion .rl i {
                width: 100%;
                height: calc(var(--p, 0) * 100%);
            }
            #infusion .hd {
                left: 16px;
                top: calc(var(--p, 0) * 100%);
            }
            #infusion .rn {
                left: 0;
                top: var(--at);
                transform: translateY(-50%);
                flex-direction: row;
                gap: 10px;
                text-align: left;
            }
            #infusion .rn b {
                width: 30px;
                height: 30px;
                font-size: 12px;
            }
            #infusion .rn span { align-items: flex-start; }
            #infusion .rn strong { display: block; font-size: 12px; }
            #infusion .rn small { font-size: 9.5px; margin-top: 1px; }
            #infusion .pinned-stage {
                align-items: center;
                min-height: 0;
                border-left: 1px solid var(--line);
                padding-left: 28px;
                padding-top: 0;
            }
            #infusion .pinned-card { gap: 6px; }
            #infusion .step-title { font-size: 1.35rem; }
            #infusion .step-desc { font-size: 12.5px; line-height: 1.5; }
        }
        /* 5. Review cards on tablet/desktop: md:line-r and md:line-b are used in the HTML but are not Tailwind classes and were
              never defined. Two-class selectors so they beat Tailwind's md:border-0 whatever the file order. */
        @media (min-width: 768px) {
            .review-card.md\:line-r { border-right: 1px solid rgba(22, 19, 17, 0.12); }
            .review-card.md\:line-b { border-bottom: 1px solid rgba(22, 19, 17, 0.12); }
        }

        /* 6. If WhatsApp does not open by itself, the manual link becomes a big, obvious button */
        #wa-retry.wa-retry-hot { display: block; margin-top: 10px; padding: 12px 16px; border-radius: 999px; background: #0f7a3f; color: #fff !important; text-align: center; font-weight: 700; text-decoration: none !important; }

        /* 7. One height for every Add-to-Bag button (products + bundle) and the Stepper Pill, so buttons match and the price row never shifts */
        [data-product-add],
        [data-product-stepper],
        button[onclick^="addDuoBundle"] {
            height: 48px;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
            box-sizing: border-box;
        }
        @media (min-width: 1024px) {
            [data-product-add],
            [data-product-stepper],
            button[onclick^="addDuoBundle"] {
                height: 50px;
            }
        }

        /* 7. Larger invisible tap areas for small controls (nothing changes visually).
              Each control grows only into empty space around it; neighbouring areas never overlap. */
        #mobile-herb-pills .ing-pill,
        #table-overview-btn,
        button[aria-label^="Decrease"], button[aria-label^="Increase"],
        button[aria-label="Open Menu"], #header-bag-btn,
        button[aria-label="Close menu"], button[aria-label="Close Ritual Bag"], button[aria-label="Close photo"],
        footer a[aria-label="Instagram"], footer a[aria-label="Facebook"], footer a[aria-label="TikTok"] { position: relative; }
        #mobile-herb-pills .ing-pill::before,
        #table-overview-btn::before,
        button[aria-label^="Decrease"]::before, button[aria-label^="Increase"]::before,
        button[aria-label="Open Menu"]::before, #header-bag-btn::before,
        button[aria-label="Close menu"]::before, button[aria-label="Close Ritual Bag"]::before, button[aria-label="Close photo"]::before,
        footer a[aria-label="Instagram"]::before, footer a[aria-label="Facebook"]::before, footer a[aria-label="TikTok"]::before {
            content: ""; position: absolute; inset: calc(-1 * var(--tap-y, 0px)) calc(-1 * var(--tap-x, 0px));
        }
        #mobile-herb-pills .ing-pill { --tap-x: 3px; --tap-y: 3px; }                 /* half of the 6px gap between pills */
        #table-overview-btn { --tap-x: 6px; --tap-y: 13px; }
        button[aria-label^="Decrease"], button[aria-label^="Increase"] { --tap-x: 6px; --tap-y: 6px; }   /* 32px -> 44px */
        button[aria-label="Open Menu"] { --tap-x: 4px; --tap-y: 4px; }               /* 36px -> 44px */
        #header-bag-btn { --tap-y: 5px; }                                            /* 35px -> 45px tall */
        button[aria-label="Close menu"], button[aria-label="Close Ritual Bag"], button[aria-label="Close photo"] { --tap-x: 6px; --tap-y: 6px; }
        footer a[aria-label="Instagram"], footer a[aria-label="Facebook"], footer a[aria-label="TikTok"] { --tap-x: 12px; --tap-y: 8px; } /* half of the 24px gap */
    </style>
```

### label-fixes + infusion-gap-fix (`index.html:985:1002`)

```css
    <style id="label-fixes">
        /* Label clean-up (Dec 2026) */
        .ing-pill { text-transform: none; letter-spacing: 0.03em; font-size: 12px; }
        .rv-meta { text-transform: none; letter-spacing: 0.01em; font-size: 13px; }
        .legal-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 22px; padding-top: 20px; font-size: 12px; letter-spacing: 0.04em; }
        .legal-links a { color: rgba(250,247,242,0.65); text-decoration: none; padding: 8px 2px; transition: color .3s; }
        .legal-links a:hover { color: #c8a45d; }
        .pill-hint { font-size: 12px; color: rgba(22,19,17,0.6); font-weight: 500; }
        @media (max-width: 639px) {
            .card-meta { letter-spacing: 0.16em; }
            .bundle-pill { white-space: nowrap; }
            .bundle-pill .bp-long { display: none; }   /* heading below already says "Buy Both Together" */
        }
    </style>
    <style id="infusion-gap-fix">
        #infusion .pinned-sticky { pointer-events: none; }
        #infusion .pinned-sticky > * { pointer-events: auto; }
    </style>
```
