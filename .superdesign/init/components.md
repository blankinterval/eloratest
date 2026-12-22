# Components

Project: Elora Beauty by Rabi (elorabyrabi.store). Static one-page shop, no framework: hand-written HTML + Tailwind 3.4 (built CSS inlined in index.html <style id="tailwind">) + vanilla JS. Cloudflare Pages + Pages Functions (functions/api/order.js) + D1. Checkout = WhatsApp cash-on-delivery order.


There is no component directory. Shared UI primitives are repeated inline in `index.html`. Below are the canonical instances (full markup).

## Buttons (primary gold pill + outline pill), final CTA

### index.html (`index.html:2196:2205`)

```html
        <section class="bg-espresso text-cream pt-12 lg:pt-20 pb-8 lg:pb-12 text-center px-4">
            <div class="reveal">
                <h2 class="font-playfair text-3xl sm:text-5xl mb-3">Ready to try <span class="italic text-gold">Elora</span>?</h2>
                <p class="text-cream/75 text-sm mb-7 max-w-lg mx-auto">Start with our signature 8-hour infused Herbal Hair Oil — Cash on Delivery nationwide.</p>
                <div class="flex flex-wrap justify-center gap-3.5">
                    <button onclick="addToBag('oil', this)" class="bg-gold text-espresso hover:bg-cream transition-colors rounded-full px-8 py-4 text-[11px] uppercase tracking-[0.2em] font-bold shadow-lg"><span class="js-add-label">Order Herbal Hair Oil — <span data-elora="price:oil">Rs. 1,850</span></span></button>
                    <a href="https://wa.me/923332952456" target="_blank" rel="noopener noreferrer" class="border border-cream/40 hover:border-gold hover:text-gold rounded-full px-8 py-4 text-[11px] uppercase tracking-[0.2em] font-bold no-underline">Ask a question on WhatsApp</a>
                </div>
            </div>
        </section>
```

## Trust bar (mobile ticker + desktop 4-up)

### index.html (`index.html:1288:1316`)

```html
        <!-- TRUST BAR (2x2 Grid on md/lg Tablets & Smaller Laptops; 4-Column Row on xl+ 1280px) -->
        <div class="bg-umber text-cream line-b-light relative z-20">
            <div class="md:hidden h-[34px] px-3 flex items-center justify-between text-[length:10.5px] uppercase tracking-[0.08em] font-semibold text-cream/85 whitespace-nowrap overflow-x-auto no-scrollbar">
                <span>100% Natural Herbs</span>
                <span class="text-gold text-[11px] px-1">✦</span>
                <span>8-Hr Slow Infusion</span>
                <span class="text-gold text-[11px] px-1">✦</span>
                <span>Nationwide COD</span>
            </div>

            <div class="hidden md:grid max-w-[1700px] mx-auto md:grid-cols-2 xl:grid-cols-4">
                <div class="px-6 xl:px-8 py-3.5 xl:py-5 border-r border-b xl:border-b-0 border-cream/10 flex items-center justify-between gap-3">
                    <span class="text-[11px] uppercase tracking-[0.18em] xl:tracking-[0.22em] font-semibold text-cream/90">100% Natural Herbs</span>
                    <span class="font-playfair italic text-gold text-xs shrink-0">01</span>
                </div>
                <div class="px-6 xl:px-8 py-3.5 xl:py-5 xl:border-r border-b xl:border-b-0 border-cream/10 flex items-center justify-between gap-3">
                    <span class="text-[11px] uppercase tracking-[0.18em] xl:tracking-[0.22em] font-semibold text-cream/90">No Mineral Oil or Parabens</span>
                    <span class="font-playfair italic text-gold text-xs shrink-0">02</span>
                </div>
                <div class="px-6 xl:px-8 py-3.5 xl:py-5 border-r border-cream/10 flex items-center justify-between gap-3">
                    <span class="text-[11px] uppercase tracking-[0.18em] xl:tracking-[0.22em] font-semibold text-cream/90">8-Hr Slow Infusion</span>
                    <span class="font-playfair italic text-gold text-xs shrink-0">03</span>
                </div>
                <div class="px-6 xl:px-8 py-3.5 xl:py-5 flex items-center justify-between gap-3">
                    <span class="text-[11px] uppercase tracking-[0.18em] xl:tracking-[0.22em] font-semibold text-cream/90">Nationwide COD</span>
                    <span class="font-playfair italic text-gold text-xs shrink-0">04</span>
                </div>
            </div>
        </div>
```

## Section intro (eyebrow label + Playfair heading)

### index.html (`index.html:1321:1329`)

```html
            <div class="grid grid-cols-12 line-b bg-travertine px-4 sm:px-10 lg:px-14 py-5 sm:py-8 items-center reveal">
                <div class="col-span-12 md:col-span-6">
                    <span class="text-[11px] sm:text-[11px] uppercase tracking-[0.3em] text-gold font-bold block mb-0.5 sm:mb-1">Our Collection</span>
                    <h2 class="font-playfair text-2xl sm:text-4xl">Hair &amp; Skin Essentials</h2>
                </div>
                <div class="col-span-12 md:col-span-6 md:text-right mt-1 md:mt-0">
                    <span class="text-[11px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.24em] text-espresso/60 font-semibold">Handcrafted in Small Batches</span>
                </div>
            </div>
```

## Product card, phone/tablet (hair oil): photo gallery, price, tabs, chips, add-to-bag/stepper

### index.html (`index.html:1338:1422`)

```html
                <article id="crown-mobile" class="bg-travertine px-4 sm:px-6 py-6 flex flex-col justify-between reveal">
                    <div>
                        <div class="flex justify-between items-center md:flex-col md:items-start md:gap-0.5 text-[11px] uppercase tracking-[0.22em] text-espresso/55 font-bold mb-2 px-0.5 card-meta">
                            <span>01 // HERBAL HAIR OIL</span>
                            <span>200 ML</span>
                        </div>

                        <div class="pg-m relative w-full aspect-[4/4.3] rounded-2xl bg-espresso overflow-hidden shadow-md border border-espresso/10 mb-4" data-gallery="track" role="region" aria-roledescription="carousel" aria-label="Elora Herbal Hair Oil photos"><div class="pg-track" tabindex="0" aria-label="Swipe to see more photos"><div class="pg-slide on" role="group" aria-roledescription="slide" aria-label="1 of 2"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" loading="lazy" decoding="async" alt="Elora Herbal Hair Oil Flatlay" data-src="hair-oil-800.webp" data-srcset="hair-oil-800.webp 800w, hair-oil-1400.webp 1400w" sizes="(min-width:1700px) 850px, (min-width:768px) 50vw, 100vw" width="1400" height="1738"><div class="absolute bottom-2.5 left-2.5 right-2.5 bg-espresso/75 backdrop-blur-md text-cream px-3 py-1.5 rounded-lg border border-white/15 flex justify-between items-center gap-2"><span class="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold whitespace-nowrap">8-Hour Gentle Infusion</span><span class="text-gold font-playfair italic text-[11px] whitespace-nowrap shrink-0">14 Herbs &amp; 6 Oils</span></div></div><div class="pg-slide" role="group" aria-roledescription="slide" aria-label="2 of 2" aria-hidden="true" style="--op:center 42%"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" loading="lazy" decoding="async" alt="Pouring Elora Herbal Hair Oil into the palm of a hand" data-src="oil-pour-800.jpg" data-srcset="oil-pour-800.jpg 800w, oil-pour-1400.jpg 1400w" sizes="(min-width:1700px) 850px, (min-width:768px) 50vw, 100vw" width="1400" height="1875"><div class="absolute bottom-2.5 left-2.5 right-2.5 bg-espresso/75 backdrop-blur-md text-cream px-3 py-1.5 rounded-lg border border-white/15 flex justify-between items-center gap-2"><span class="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold whitespace-nowrap">100% Herbal</span><span class="text-gold font-playfair italic text-[11px] whitespace-nowrap shrink-0">6 Cold-Pressed Oils</span></div></div></div><div class="pg-dots" role="group" aria-label="Choose photo"><button type="button" class="pg-dot" data-pg-go="0" aria-label="Show photo 1 of 2" aria-current="true"></button><button type="button" class="pg-dot" data-pg-go="1" aria-label="Show photo 2 of 2" aria-current="false"></button></div></div>

                        <div class="mb-4">
                            <h3 class="font-playfair text-2xl text-espresso leading-tight mb-3 md:min-h-[3.6rem] flex items-end">Elora Herbal Hair Oil</h3>

                            <div class="flex items-center justify-between py-2.5 pl-4 pr-2.5 rounded-xl bg-cream border border-espresso/12">
                                <div class="flex items-baseline gap-1.5">
                                                                        <span data-elora="price:oil" class="font-playfair text-xl font-bold text-espresso">Rs. 1,850</span>
                                </div>
                                <!-- Option 3B: Default Add Button (Shown when qty === 0) -->
                                <button onclick="addToBag('oil', this)" data-product-add="oil" class="js-add-btn group bg-soot text-cream border border-gold/85 hover:bg-gold hover:text-espresso px-6 py-3.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 shadow-md inline-flex items-center justify-center gap-2.5 shrink-0 whitespace-nowrap">
                                    <i class="ic-w js-add-icon text-xs text-gold transition-colors" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-bag-shopping"/></svg></i>
                                    <span class="js-add-label">Add to Bag</span>
                                </button>
                                <!-- Option 3B: Inline Stepper Pill (Shown when qty > 0) -->
                                <div data-product-stepper="oil" class="hidden items-center bg-soot text-cream border border-gold rounded-full p-1 shadow-md shrink-0">
                                    <button type="button" onclick="adjustQty('oil', -1)" aria-label="Decrease Hair Oil quantity" class="w-8 h-8 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-espresso transition-colors font-bold text-sm cursor-pointer">
                                        <i class="ic-w text-[10px] pointer-events-none" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-minus"/></svg></i>
                                    </button>
                                    <span class="px-2.5 text-[11px] uppercase tracking-[0.16em] font-bold whitespace-nowrap select-none">
                                        <span data-product-qty="oil" class="text-gold">1</span> in Bag
                                    </span>
                                    <button type="button" onclick="addToBag('oil', this)" aria-label="Increase Hair Oil quantity" class="w-8 h-8 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-espresso transition-colors font-bold text-sm cursor-pointer">
                                        <i class="ic-w text-[10px] pointer-events-none" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-plus"/></svg></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div data-swipe-tabs="oil" class="bg-cream rounded-xl border border-espresso/12 overflow-hidden">
                        <div role="tablist" aria-label="Elora Herbal Hair Oil details" class="grid grid-cols-3 border-b border-espresso/10 bg-sand/25 px-2 pt-1 gap-1">
                            <button id="oil-tab-0" role="tab" aria-selected="true" aria-controls="oil-panel-0" onclick="switchMobileProductTab('oil', 0, this)" class="oil-m-tab py-1.5 border-b-2 border-gold text-[10px] uppercase tracking-[0.16em] font-bold text-espresso transition-all">
                                Overview
                            </button>
                            <button id="oil-tab-1" role="tab" aria-selected="false" aria-controls="oil-panel-1" onclick="switchMobileProductTab('oil', 1, this)" class="oil-m-tab py-1.5 border-b-2 border-transparent text-[10px] uppercase tracking-[0.16em] font-semibold text-espresso/55 hover:text-espresso transition-all">
                                Key Actives
                            </button>
                            <button id="oil-tab-2" role="tab" aria-selected="false" aria-controls="oil-panel-2" onclick="switchMobileProductTab('oil', 2, this)" class="oil-m-tab py-1.5 border-b-2 border-transparent text-[10px] uppercase tracking-[0.16em] font-semibold text-espresso/55 hover:text-espresso transition-all">
                                How to Use
                            </button>
                        </div>

                        <div class="p-3.5 min-h-[172px] flex flex-col justify-center">
                            <div id="oil-panel-0" role="tabpanel" aria-labelledby="oil-tab-0" class="oil-m-panel space-y-2.5">
                                <p class="text-xs text-espresso/80 leading-relaxed">
                                    A deeply nourishing herbal hair oil inspired by traditional South Asian hair care. Steeped slowly for 8 hours on gentle heat so 6 pure cold-pressed oils absorb the full goodness of 14 whole herbs without heat damage.
                                </p>
                                <div class="grid grid-cols-2 gap-1.5 text-[11px] font-semibold text-espresso">
                                    <div class="flex items-center gap-1.5 bg-travertine px-2.5 py-1.5 rounded-lg"><i class="ic-w text-gold text-[11px]" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-check"/></svg></i> Reduces Hair Fall</div>
                                    <div class="flex items-center gap-1.5 bg-travertine px-2.5 py-1.5 rounded-lg"><i class="ic-w text-gold text-[11px]" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-check"/></svg></i> Strengthens Roots</div>
                                    <div class="flex items-center gap-1.5 bg-travertine px-2.5 py-1.5 rounded-lg"><i class="ic-w text-gold text-[11px]" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-check"/></svg></i> Natural Shine</div>
                                    <div class="flex items-center gap-1.5 bg-travertine px-2.5 py-1.5 rounded-lg"><i class="ic-w text-gold text-[11px]" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-check"/></svg></i> Paraben-Free</div>
                                </div>
                            </div>

                            <div id="oil-panel-1" role="tabpanel" aria-labelledby="oil-tab-1" class="oil-m-panel hidden space-y-2 text-xs">
                                <div class="p-2.5 rounded-lg bg-travertine">
                                    <span class="text-[11px] uppercase tracking-[0.18em] text-gold font-bold block mb-0.5">14 Whole Herbs</span>
                                    <p class="text-espresso font-medium leading-relaxed">Amla, Reetha, Shikakai, Balchar, Ratanjot, Rosemary Leaves, Black Cumin, Methi Dana, Alsi, Nagar Motha &amp; Poppy Seeds.</p>
                                </div>
                                <div class="p-2.5 rounded-lg bg-travertine">
                                    <span class="text-[11px] uppercase tracking-[0.18em] text-gold font-bold block mb-0.5">6 Cold-Pressed Oils</span>
                                    <p class="text-espresso font-medium leading-relaxed">Argan Oil, Jojoba Oil, Pumpkin Seed Oil &amp; Sweet Almond Oil extracted without high heat.</p>
                                </div>
                            </div>

                            <div id="oil-panel-2" role="tabpanel" aria-labelledby="oil-tab-2" class="oil-m-panel hidden space-y-1.5">
                                <span class="text-[11px] uppercase tracking-[0.18em] text-gold font-bold block">Scalp &amp; Root Massage</span>
                                <p class="text-xs text-espresso/80 leading-relaxed">
                                    Part dry hair and apply onto scalp and roots. Massage gently for 5–10 minutes, then work through lengths. Leave for 2–4 hours or overnight before washing.
                                </p>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- MOBILE PRODUCT 02: WHITENING & BRIGHTENING CREAM -->
```

## Bundle banner

### index.html (`index.html:1725:1758`)

```html
                <div class="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-8">
                    
                    <div class="flex items-center gap-3.5 sm:gap-6 text-left">
                        <div class="flex items-center -space-x-3.5 sm:-space-x-5 shrink-0">
                            <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" loading="lazy" decoding="async" data-src="hair-oil-thumb.webp" width="240" height="298" alt="Elora Hair Oil" class="w-14 h-16 sm:w-24 sm:h-28 object-cover rounded-xl border-2 border-cream shadow-md -rotate-3">
                            <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" loading="lazy" decoding="async" data-src="brightening-cream-thumb.webp" width="240" height="298" alt="Elora Brightening Cream" class="w-14 h-16 sm:w-24 sm:h-28 object-cover rounded-xl border-2 border-cream shadow-md rotate-3 relative z-10">
                        </div>
                        <div>
                            <span class="inline-block px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-gold/20 border border-gold/40 text-[11px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.28em] text-espresso font-bold mb-1 sm:mb-2 bundle-pill">
                                <span class="bp-long">Complete Hair &amp; Skin Set • </span>Save <span data-elora="price:discount">Rs. 400</span>
                            </span>
                            <h3 class="font-playfair text-lg sm:text-4xl text-espresso mb-0.5 sm:mb-2">Buy Both Together &amp; Save</h3>
                            <p class="text-[11px] sm:text-sm text-espresso/70 max-w-xl leading-relaxed">
                                Get the 200 ml Herbal Hair Oil (<span data-elora="price:oil">Rs. 1,850</span>) and 20 g SPF 50 Brightening Cream (<span data-elora="price:cream">Rs. 1,100</span>) together.
                            </p>
                        </div>
                    </div>

                    <div class="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-4 sm:gap-6 pt-3 sm:pt-0 border-t border-espresso/10 sm:border-0 shrink-0">
                        <div class="flex sm:block items-baseline gap-2 text-left sm:text-right">
                                                        <div class="flex items-baseline gap-2 sm:justify-end">
                                <span class="font-playfair text-xs sm:text-base text-espresso/40 line-through whitespace-nowrap" data-elora="price:full">Rs. 2,950</span>
                                <span data-elora="price:bundle" class="font-playfair text-xl sm:text-3xl font-bold text-espresso whitespace-nowrap">Rs. 2,550</span>
                            </div>
                        </div>
                        <button onclick="addDuoBundle(this)" class="js-add-btn group bg-soot text-cream border border-gold/85 hover:bg-gold hover:text-espresso px-6 py-3.5 lg:px-8 lg:py-4 rounded-full text-[11px] uppercase tracking-[0.2em] lg:tracking-[0.22em] font-bold transition-all duration-300 shadow-md inline-flex items-center justify-center gap-2.5 shrink-0 whitespace-nowrap">
                            <i class="ic-w js-add-icon text-xs text-gold transition-colors" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-bag-shopping"/></svg></i>
                            <span class="js-add-label">Add to Bag</span>
                        </button>
                    </div>

                </div>
            </div>

```

## Review card (one of three)

### index.html (`index.html:2020:2050`)

```html
                    <article class="review-card w-[82vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-center p-5 sm:p-8 bg-travertine border border-espresso/15 md:border-0 md:line-r md:line-b rounded-2xl md:rounded-none flex flex-col justify-between">
                        <div>
                            <div class="flex justify-between items-center mb-4 sm:mb-6">
                                <div class="text-gold text-[11px] sm:text-[11px] flex gap-1" role="img" aria-label="Rated 5 out of 5"><i class="ic-w" aria-hidden="true"><svg class="ic" viewBox="0 0 576 512" width="1.125em" height="1em" focusable="false"><use href="#ic-star"/></svg></i><i class="ic-w" aria-hidden="true"><svg class="ic" viewBox="0 0 576 512" width="1.125em" height="1em" focusable="false"><use href="#ic-star"/></svg></i><i class="ic-w" aria-hidden="true"><svg class="ic" viewBox="0 0 576 512" width="1.125em" height="1em" focusable="false"><use href="#ic-star"/></svg></i><i class="ic-w" aria-hidden="true"><svg class="ic" viewBox="0 0 576 512" width="1.125em" height="1em" focusable="false"><use href="#ic-star"/></svg></i><i class="ic-w" aria-hidden="true"><svg class="ic" viewBox="0 0 576 512" width="1.125em" height="1em" focusable="false"><use href="#ic-star"/></svg></i></div>
                                <span class="text-[11px] sm:text-[11px] uppercase tracking-[0.2em] text-[#25D366] font-bold"><i class="ic-w" aria-hidden="true"><svg class="ic" viewBox="0 0 512 512" width="1em" height="1em" focusable="false"><use href="#ic-circle-check"/></svg></i> Verified</span>
                            </div>
                            <p class="font-playfair text-sm sm:text-lg text-espresso leading-relaxed mb-5 sm:mb-6">
                                "Been using the hair oil for a month now, my hair feel softer and with a lot of volume. Definitely recommended."
                            </p>
                        </div>
                        <div>
                            <button type="button" onclick="openReviewLightbox('review-1.webp', 'Alishba A. — Herbal Hair Oil Result')" class="mb-4 w-full p-2 rounded-xl bg-cream border border-espresso/12 hover:border-gold transition-colors flex items-center justify-between gap-3 text-left group cursor-pointer">
                                <span class="flex items-center gap-3">
                                    <span class="w-11 h-11 rounded-lg overflow-hidden bg-espresso shrink-0 border border-espresso/15">
                                        <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" loading="lazy" decoding="async" data-src="review-1-thumb.webp" width="88" height="88" alt="Alishba A. hair oil result" class="w-full h-full review-thumb-crop transition-transform duration-300 group-hover:scale-125">
                                    </span>
                                    <span>
                                        <span class="text-[10px] uppercase tracking-[0.16em] font-bold text-espresso block">Customer Photo</span>
                                        <span class="text-[11px] text-gold font-medium">Tap to view result</span>
                                    </span>
                                </span>
                                <i class="ic-w text-xs text-espresso/50 group-hover:text-gold pr-2 pointer-events-none" aria-hidden="true"><svg class="ic" viewBox="0 0 512 512" width="1em" height="1em" focusable="false"><use href="#ic-magnifying-glass-plus"/></svg></i>
                            </button>
                            <div class="pt-3.5 sm:pt-4 line-t flex justify-between items-center text-[11px] sm:text-[11px] uppercase tracking-[0.18em] rv-meta">
                                <span class="font-bold text-espresso">Alishba A.</span>
                                <span class="text-espresso/55 font-semibold">Herbal Hair Oil</span>
                            </div>
                        </div>
                    </article>

                    <!-- Review 2: Hifza M. (With Customer Cream Photo Pill) -->
```

## FAQ accordion

### index.html (`index.html:2117:2193`)

```html
        <section id="faq" class="py-12 lg:py-24 bg-travertine line-b">
            <div class="max-w-3xl mx-auto px-4 sm:px-10 reveal">
                <span class="text-gold uppercase tracking-[0.3em] text-[11px] font-bold block mb-2">Before You Order</span>
                <h2 class="font-playfair text-3xl sm:text-4xl mb-8">Questions, answered</h2>
                <div class="line-t">
                    <div class="acc-item open line-b">
                        <button type="button" onclick="toggleAccordion(this)" class="w-full py-4 flex justify-between items-center text-left font-semibold text-sm gap-4 cursor-pointer">
                            <span>How does ordering work?</span>
                            <span class="w-7 h-7 flex items-center justify-center shrink-0 pointer-events-none">
                                <i class="ic-w text-gold transition-transform duration-300 acc-icon" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-plus"/></svg></i>
                            </span>
                        </button>
                        <div class="acc-body">
                            <div class="overflow-hidden">
                                <p class="text-sm text-espresso/80 leading-relaxed pb-4 pr-4">Add items to your bag, enter your delivery details, and confirm on WhatsApp. We reply to confirm your order, and you pay cash on delivery—nothing is charged online.</p>
                            </div>
                        </div>
                    </div>

                    <div class="acc-item line-b">
                        <button type="button" onclick="toggleAccordion(this)" class="w-full py-4 flex justify-between items-center text-left font-semibold text-sm gap-4 cursor-pointer">
                            <span>How long does delivery take, and what does it cost?</span>
                            <span class="w-7 h-7 flex items-center justify-center shrink-0 pointer-events-none">
                                <i class="ic-w text-gold transition-transform duration-300 acc-icon" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-plus"/></svg></i>
                            </span>
                        </button>
                        <div class="acc-body">
                            <div class="overflow-hidden">
                                <p class="text-sm text-espresso/80 leading-relaxed pb-4 pr-4">Orders are delivered within <strong class="font-semibold text-espresso">2–5 working days</strong> across Pakistan. Delivery charges are <strong data-elora="price:twin" class="font-semibold text-espresso">Rs. 200</strong> for Islamabad &amp; Rawalpindi, and <strong data-elora="price:nationwide" class="font-semibold text-espresso">Rs. 250</strong> nationwide.</p>
                            </div>
                        </div>
                    </div>

                    <div class="acc-item line-b">
                        <button type="button" onclick="toggleAccordion(this)" class="w-full py-4 flex justify-between items-center text-left font-semibold text-sm gap-4 cursor-pointer">
                            <span>Can I return or exchange a product?</span>
                            <span class="w-7 h-7 flex items-center justify-center shrink-0 pointer-events-none">
                                <i class="ic-w text-gold transition-transform duration-300 acc-icon" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-plus"/></svg></i>
                            </span>
                        </button>
                        <div class="acc-body">
                            <div class="overflow-hidden">
                                <p class="text-sm text-espresso/80 leading-relaxed pb-4 pr-4">Yes—we stand behind our formulations. If you are not satisfied with your purchase, you can request a return or exchange within <strong class="font-semibold text-espresso">10 days</strong> of receiving your order. Simply message us on WhatsApp to initiate the request and ship the product back to our company address; once we receive the returned item, we will promptly issue your refund or dispatch your exchange.</p>
                            </div>
                        </div>
                    </div>

                    <div class="acc-item line-b">
                        <button type="button" onclick="toggleAccordion(this)" class="w-full py-4 flex justify-between items-center text-left font-semibold text-sm gap-4 cursor-pointer">
                            <span>Is it suitable for sensitive skin or allergies?</span>
                            <span class="w-7 h-7 flex items-center justify-center shrink-0 pointer-events-none">
                                <i class="ic-w text-gold transition-transform duration-300 acc-icon" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-plus"/></svg></i>
                            </span>
                        </button>
                        <div class="acc-body">
                            <div class="overflow-hidden">
                                <p class="text-sm text-espresso/80 leading-relaxed pb-4 pr-4">Our formulas are free from parabens, mineral oils, and synthetic fragrances, making them gentle for daily use. However, because we use real, concentrated botanicals—including <strong class="font-semibold text-espresso">Sweet Almond Oil</strong>, <strong class="font-semibold text-espresso">Argan Oil</strong>, cold-pressed seed oils, and <strong class="font-semibold text-espresso">Vitamin C</strong>—natural sensitivities can still occur. If you have known nut/seed allergies or reactive skin, please review our full ingredient list and perform a 24-hour patch test on your inner forearm or behind your ear before full application.</p>
                            </div>
                        </div>
                    </div>

                    <div class="acc-item line-b">
                        <button type="button" onclick="toggleAccordion(this)" class="w-full py-4 flex justify-between items-center text-left font-semibold text-sm gap-4 cursor-pointer">
                            <span>What is the shelf life?</span>
                            <span class="w-7 h-7 flex items-center justify-center shrink-0 pointer-events-none">
                                <i class="ic-w text-gold transition-transform duration-300 acc-icon" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-plus"/></svg></i>
                            </span>
                        </button>
                        <div class="acc-body">
                            <div class="overflow-hidden">
                                <p class="text-sm text-espresso/80 leading-relaxed pb-4 pr-4">Because our formulations are handcrafted in small batches without synthetic preservatives or parabens, they maintain peak freshness for <strong class="font-semibold text-espresso">12 months (1 year)</strong>. To preserve the potency of the cold-pressed oils and active botanical extracts, keep your products tightly sealed in a cool, dry place away from direct sunlight and moisture.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
```

## Bag line items + empty state (JS template, renderBag)

### index.html (`index.html:3489:3594`)

```js
        function renderBag() {
            const container = document.getElementById('bag-items');
            const origTotalEl = document.getElementById('bag-original-total');
            const formSection = document.getElementById('bag-form-section');
            const confirmBtn = document.getElementById('confirm-btn');
            const savedEl = document.getElementById('bag-saved');

            const { count, bundlePairs, totalDiscount } = getBagTotals();
            confirmBtn.disabled = !count;
            confirmBtn.classList.toggle('opacity-40', !count);
            confirmBtn.classList.toggle('cursor-not-allowed', !count);
            formSection?.classList.toggle('hidden', count === 0);

            // While the "order message is ready" panel shows, its own total and buttons replace the footer's
            const showingSentPanel = count === 0 && !!sentOrder;
            document.getElementById('bag-total-row')?.classList.toggle('hidden', showingSentPanel);
            confirmBtn.classList.toggle('hidden', showingSentPanel);
            // The terms note belongs to the Checkout button, so it goes when the button does
            document.getElementById('bag-terms')?.classList.toggle('hidden', showingSentPanel);

            if (count === 0 && sentOrder) {
                container.innerHTML = `
                    <div id="bag-confirmed" role="status" class="py-12 text-center">
                        <p class="font-playfair text-2xl text-espresso mb-2">Your order message is ready</p>
                        <p class="text-xs text-espresso/70 max-w-xs mx-auto mb-1">Send it in WhatsApp to finish your cash on delivery order. We'll reply there to confirm it.</p>
                        ${sentOrder.number ? `<p class="text-xs text-espresso/60 max-w-xs mx-auto mb-1">Order number: <strong class="text-espresso">${sentOrder.number}</strong></p>` : ''}
                        <p class="text-xs text-espresso/60 max-w-xs mx-auto mb-5">Total COD payable: <strong class="text-espresso">Rs. ${fmt(sentOrder.total)}</strong></p>
                        <div class="flex flex-col gap-2.5 max-w-xs mx-auto">
                            <a id="wa-retry" href="${sentOrder.url}" target="_blank" rel="noopener noreferrer" class="px-6 py-3.5 bg-soot text-cream border border-gold/75 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-gold hover:text-espresso transition-colors no-underline">
                                Reopen WhatsApp
                            </a>
                            <button type="button" onclick="restoreSentOrder()" class="px-6 py-3 border border-espresso/25 text-espresso rounded-full text-[10px] uppercase tracking-[0.18em] font-bold hover:border-gold transition-colors">
                                Change this order
                            </button>
                            <button type="button" onclick="startNewOrder()" class="py-2 text-[10px] uppercase tracking-[0.16em] font-semibold text-espresso/60 underline underline-offset-4 hover:text-espresso">
                                Start a new order
                            </button>
                        </div>
                    </div>
                `;
                origTotalEl.classList.add('hidden');
                savedEl.classList.add('hidden');
                updateDeliveryDisplay();
                return;
            }

            if (count === 0) {
                container.innerHTML = `
                    <div class="py-16 text-center">
                        <p class="font-playfair text-2xl text-espresso mb-2">Your Ritual Bag is Empty</p>
                        <p class="text-xs text-espresso/60 max-w-xs mx-auto mb-6">Select our signature Herbal Hair Oil or get the complete bundle below.</p>
                        <div class="flex flex-col gap-2.5 max-w-xs mx-auto">
                            <button onclick="addToBag('oil')" class="px-6 py-3.5 bg-soot text-cream border border-gold/75 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-gold hover:text-espresso transition-colors">
                                + Add Herbal Hair Oil (Rs. ${fmt(products.oil.price)})
                            </button>
                            <button onclick="addDuoBundle()" class="px-6 py-3 border border-espresso/25 text-espresso rounded-full text-[10px] uppercase tracking-[0.18em] font-bold hover:border-gold transition-colors">
                                + Add Complete Set (Rs. ${fmt(products.oil.price + products.cream.price - BUNDLE_DISCOUNT_PER_PAIR)} · Save Rs. ${fmt(BUNDLE_DISCOUNT_PER_PAIR)})
                            </button>
                        </div>
                    </div>
                `;
                origTotalEl.classList.add('hidden');
                savedEl.classList.add('hidden');
                updateDeliveryDisplay();
                return;
            }

            let html = '';

            ['oil', 'cream'].forEach(k => {
                if (bag[k] > 0) {
                    const p = products[k];
                    const sub = p.price * bag[k];
                    html += `
                        <div class="flex gap-4 pb-6 line-b items-center">
                            <img loading="lazy" decoding="async" src="${p.img}" width="80" height="96" alt="${p.name}" class="w-20 h-24 object-cover rounded-xl bg-sand shrink-0">
                            <div class="grow">
                                <h4 class="font-playfair text-lg text-espresso">${p.name}</h4>
                                <span class="text-[11px] uppercase tracking-[0.16em] text-espresso/50 block mb-3">${p.meta}</span>
                                <div class="flex items-center justify-between">
                                    <div class="inline-flex items-center border border-espresso/20 rounded-full px-2.5 py-1 gap-3">
                                        <button onclick="adjustQty('${k}', -1)" aria-label="Decrease quantity" class="w-8 h-8 text-base hover:text-gold font-bold">-</button>
                                        <span class="text-xs font-bold">${bag[k]}</span>
                                        <button onclick="adjustQty('${k}', 1)" aria-label="Increase quantity" class="w-8 h-8 text-base hover:text-gold font-bold">+</button>
                                    </div>
                                    <span class="font-playfair font-bold text-lg">Rs. ${sub.toLocaleString('en-US')}</span>
                                </div>
                            </div>
                        </div>
                    `;
                }
            });

            container.innerHTML = html;

            if (bundlePairs > 0) {
                origTotalEl.classList.remove('hidden');
                // The saving now shows in the total card
                savedEl.classList.add('hidden');
            } else {
                origTotalEl.classList.add('hidden');
                savedEl.classList.add('hidden');
            }

            updateDeliveryDisplay();
        }
```
