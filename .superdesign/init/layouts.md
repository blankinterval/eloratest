# Layouts

Project: Elora Beauty by Rabi (elorabyrabi.store). Static one-page shop, no framework: hand-written HTML + Tailwind 3.4 (built CSS inlined in index.html <style id="tailwind">) + vanilla JS. Cloudflare Pages + Pages Functions (functions/api/order.js) + D1. Checkout = WhatsApp cash-on-delivery order.


## Header (fixed, frosted on scroll; logo, desktop nav, bag button, menu button)

### index.html (`index.html:1009:1043`)

```html
    <header id="atelier-header" class="fixed top-0 left-0 w-full z-40 transition-all duration-500 py-3.5 md:py-5 lg:py-7 short-land:py-2.5 px-4 sm:px-10 lg:px-14 text-cream bg-gradient-to-b from-espresso/85 to-transparent">
        <div class="max-w-[1700px] mx-auto flex items-center justify-between">
            
            <!-- Left: Hamburger up to 1279px (prevents nav/wordmark collision at 1024px) / Desktop Editorial Navigation (xl+) -->
            <div class="w-1/4 sm:w-1/3 xl:w-2/5 flex items-center gap-6">
                <button onclick="toggleMobileMenu()" class="xl:hidden w-9 h-9 shrink-0 aspect-square rounded-full border border-current/25 flex items-center justify-center text-current" aria-label="Open Menu" aria-expanded="false" aria-controls="mobile-drawer">
                    <i class="ic-w text-sm" aria-hidden="true"><svg class="ic" viewBox="0 0 512 512" width="1em" height="1em" focusable="false"><use href="#ic-bars-staggered"/></svg></i>
                </button>
                <nav class="hidden xl:flex items-center xl:gap-8 2xl:gap-10 text-[11px] uppercase tracking-[0.24em] font-medium whitespace-nowrap">
                    <a href="#duology" class="hover:text-gold transition-colors no-underline">Products</a>
                    <a href="#infusion" class="hover:text-gold transition-colors no-underline">8-Hr Process</a>
                    <a href="#herbarium" class="hover:text-gold transition-colors no-underline">Ingredients</a>
                    <a href="#patronage" class="hover:text-gold transition-colors no-underline">Our Story</a>
                </nav>
            </div>

            <!-- Center: Symmetrical Minimalist Wordmark -->
            <div class="w-2/4 sm:w-1/3 xl:w-1/5 flex flex-col items-center justify-center text-center">
                <a href="#top" class="no-underline text-current group flex flex-col items-center">
                    <span class="font-playfair text-xl sm:text-3xl md:text-4xl short-land:text-2xl tracking-[0.18em] font-normal leading-none drop-shadow">ELORA</span>
                    <span class="text-[length:10.5px] uppercase tracking-[0.35em] opacity-85 mt-1">BY RABI</span>
                </a>
            </div>

            <!-- Right: Ritual Bag Trigger -->
            <div class="w-1/4 sm:w-1/3 xl:w-2/5 flex items-center justify-end gap-2.5 sm:gap-4 lg:gap-5">
                <button onclick="openBag()" id="header-bag-btn" class="shrink-0 border border-current/50 rounded-full px-3.5 sm:px-5 lg:px-6 py-2 sm:py-2.5 text-[11px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] lg:tracking-[0.22em] font-semibold hover:bg-cream hover:text-espresso transition-all duration-300 flex items-center gap-1.5 sm:gap-2.5 whitespace-nowrap">
                    <i class="ic-w text-[11px] sm:hidden" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-bag-shopping"/></svg></i>
                    <span class="hidden sm:inline">Ritual Bag</span>
                    <span id="bag-count" class="text-gold font-bold">(0)</span>
                </button>
            </div>

        </div>
    </header>
```

## Mobile menu drawer

### index.html (`index.html:1046:1076`)

```html
    <aside id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Menu" inert class="fixed inset-0 bg-espresso text-cream z-50 transform -translate-x-full transition-transform duration-500 ease-out flex flex-col justify-between p-6 sm:p-8 overflow-y-auto">
        <div class="flex justify-between items-center pb-5 line-b-light">
            <div>
                <span class="font-playfair text-2xl tracking-[0.2em] block leading-none">ELORA</span>
                <span class="text-[11px] uppercase tracking-[0.4em] text-gold block mt-1">BY RABI</span>
            </div>
            <button onclick="toggleMobileMenu()" aria-label="Close menu" class="w-10 h-10 shrink-0 rounded-full border border-cream/20 flex items-center justify-center text-cream hover:text-gold">
                <i class="ic-w text-lg" aria-hidden="true"><svg class="ic" viewBox="0 0 384 512" width="0.75em" height="1em" focusable="false"><use href="#ic-xmark"/></svg></i>
            </button>
        </div>
        <nav class="flex flex-col gap-4 my-auto py-4">
            <a href="#crown-mobile" onclick="this.hash = window.matchMedia('(min-width:1024px)').matches ? 'crown' : 'crown-mobile'; closeMenuForNav()" class="font-playfair text-2xl text-cream hover:text-gold no-underline flex items-baseline justify-between pb-3.5 line-b-light">
                <span>01. Herbal Hair Oil</span>
                <span data-elora="price:oil" class="text-[11px] font-montserrat uppercase tracking-widest text-gold font-semibold">Rs. 1,850</span>
            </a>
            <a href="#complexion-mobile" onclick="this.hash = window.matchMedia('(min-width:1024px)').matches ? 'complexion' : 'complexion-mobile'; closeMenuForNav()" class="font-playfair text-2xl text-cream hover:text-gold no-underline flex items-baseline justify-between pb-3.5 line-b-light">
                <span>02. Brightening Cream</span>
                <span data-elora="price:cream" class="text-[11px] font-montserrat uppercase tracking-widest text-gold font-semibold">Rs. 1,100</span>
            </a>
            <a href="#infusion" onclick="closeMenuForNav()" class="font-playfair text-2xl text-cream hover:text-gold no-underline pb-3.5 line-b-light">03. 8-Hr Process</a>
            <a href="#herbarium" onclick="closeMenuForNav()" class="font-playfair text-2xl text-cream hover:text-gold no-underline pb-3.5 line-b-light">04. Ingredients</a>
            <a href="#patronage" onclick="closeMenuForNav()" class="font-playfair text-2xl text-cream hover:text-gold no-underline pb-3.5 line-b-light">05. Our Story &amp; Reviews</a>
            <a href="#faq" onclick="closeMenuForNav()" class="font-playfair text-2xl text-cream hover:text-gold no-underline">06. FAQ &amp; Delivery Info</a>
        </nav>
        <div class="pt-5 line-t-light flex justify-between items-center text-[11px] uppercase tracking-[0.2em] text-cream/60">
            <span>WhatsApp Concierge</span>
            <a href="https://wa.me/923332952456" target="_blank" rel="noopener noreferrer" class="text-gold font-bold no-underline flex items-center gap-1.5">
                <i class="ic-w text-sm" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-whatsapp"/></svg></i> <span data-elora="phone">+92 333 2952456</span>
            </a>
        </div>
    </aside>
```

## Bag drawer (cart + delivery form + pinned total/checkout)

### index.html (`index.html:1080:1164`)

```html
    <aside id="bag-drawer" role="dialog" aria-modal="true" aria-label="Your Ritual Bag" inert class="fixed top-0 right-0 w-full max-w-md bg-travertine text-espresso z-50 transform translate-x-full transition-transform duration-500 ease-out flex flex-col justify-between line-l shadow-2xl">
        
        <!-- Pinned Top Header -->
        <div class="px-5 py-4 sm:px-8 sm:py-6 line-b flex justify-between items-center bg-cream shrink-0">
            <div>
                <span class="text-[11px] uppercase tracking-[0.28em] text-gold font-bold block mb-0.5">Order Summary</span>
                <h3 class="font-playfair text-xl sm:text-2xl">Your Ritual Bag</h3>
            </div>
            <button onclick="closeBag()" aria-label="Close Ritual Bag" class="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full border border-espresso/15 flex items-center justify-center hover:bg-soot hover:text-cream transition-colors">
                <i class="ic-w" aria-hidden="true"><svg class="ic" viewBox="0 0 384 512" width="0.75em" height="1em" focusable="false"><use href="#ic-xmark"/></svg></i>
            </button>
        </div>

        <!-- Unified Scrollable Body (Items + Delivery Details Form scroll together cleanly) -->
        <div id="bag-scroll-body" class="overflow-y-auto grow flex flex-col justify-between">
            <div id="bag-items" class="p-5 sm:p-8 space-y-5 sm:space-y-6">
                <!-- Populated via JS -->
            </div>

            <div>
                <!-- Delivery Details Section (Hidden when bag is empty; scrolls naturally above mobile keyboard) -->
                <div id="bag-form-section" class="p-5 sm:px-8 sm:py-6 bg-cream/60 line-t space-y-3">
                    <div class="space-y-2 pb-3 line-b text-[10.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em]">
    <div class="flex justify-between items-baseline gap-3 text-espresso/60">
        <span class="shrink-0">Shipping</span>
        <span class="font-semibold text-espresso text-right min-w-0">Cash on Delivery · 2–5 Days</span>
    </div>
    <div class="flex justify-between items-baseline gap-3 text-espresso/60">
        <span class="shrink-0">Delivery</span>
        <span id="bag-delivery-rate" class="font-semibold text-espresso text-right min-w-0">Rs. 250 · Nationwide</span>
    </div>
</div>                    <div class="space-y-2.5 pt-1">
                        <div class="flex items-center justify-between">
                            <p class="text-[11px] uppercase tracking-[0.16em] font-bold text-espresso/70">Delivery details</p>
                            <button type="button" id="clear-cust-btn" onclick="clearSavedCustomer()" class="hidden text-[10px] uppercase tracking-[0.14em] text-espresso/50 hover:text-espresso underline font-semibold">
                                Clear saved
                            </button>
                        </div>
                        <input id="f-name" oninput="clearFieldError(this)" type="text" autocomplete="name" enterkeyhint="next" placeholder="Full name" aria-label="Full name" class="bag-input w-full bg-travertine border border-espresso/20 rounded-lg px-3 py-2.5 transition-shadow">
                        <input id="f-phone" oninput="clearFieldError(this)" type="tel" autocomplete="tel" inputmode="tel" enterkeyhint="next" placeholder="Mobile (e.g. 0333 1234567)" aria-label="Phone number" class="bag-input w-full bg-travertine border border-espresso/20 rounded-lg px-3 py-2.5 transition-shadow">
                        <input id="f-city" oninput="clearFieldError(this); updateDeliveryDisplay()" type="text" autocomplete="address-level2" enterkeyhint="next" placeholder="City (e.g. Islamabad, Lahore, Karachi)" aria-label="City" class="bag-input w-full bg-travertine border border-espresso/20 rounded-lg px-3 py-2.5 transition-shadow">
                        <textarea id="f-addr" oninput="clearFieldError(this)" rows="2" autocomplete="street-address" enterkeyhint="done" placeholder="Full delivery address" aria-label="Delivery address" class="bag-input w-full bg-travertine border border-espresso/20 rounded-lg px-3 py-2.5 transition-shadow"></textarea>
                        <p id="bag-saved" class="hidden text-xs font-semibold" style="color:#0f7a3f"></p>
                        <p id="f-err" role="alert" class="hidden text-xs text-red-700 font-medium"></p>
                        <p class="text-xs text-espresso/70">No payment now. Checkout saves your order with us and opens WhatsApp, where we confirm it. You pay cash on delivery.</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Compact Pinned Checkout Footer (With "Need Help?" + "Checkout" Buttons) -->
        <div class="px-5 pt-3.5 sm:px-8 sm:pt-4 bg-cream line-t space-y-2.5 shrink-0" style="padding-bottom:calc(1rem + env(safe-area-inset-bottom))">
            <!-- Total card: the bag's summary, set apart from the rows above -->
            <div id="bag-total-row" class="bg-travertine border border-espresso/10 rounded-2xl" style="padding:14px 18px">
                <!-- Price breakdown: products, bundle saving, delivery. Hidden until the arrow is tapped -->
                <div id="bag-breakdown" class="hidden" style="padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid rgba(22,19,17,.12)"></div>
                <div class="flex justify-between items-center gap-3">
                    <div class="min-w-0">
                        <span id="bag-total-label" class="block text-xs uppercase tracking-[0.22em] font-bold">Total</span>
                        <span id="bag-total-note" class="hidden block text-xs font-semibold" style="margin-top:6px"></span>
                    </div>
                    <div class="flex items-center shrink-0" style="gap:4px">
                        <div class="flex flex-col items-end">
                            <span id="bag-original-total" class="hidden font-playfair text-sm text-espresso/40 line-through whitespace-nowrap">Rs. 2,950</span>
                            <span id="bag-total" class="font-playfair font-bold whitespace-nowrap" style="font-size:30px;line-height:1.1">Rs. 0</span>
                        </div>
                        <button id="bag-breakdown-btn" type="button" onclick="toggleBagBreakdown()" aria-expanded="false" aria-controls="bag-breakdown" aria-label="Show price breakdown" class="hidden items-center justify-center shrink-0" style="width:40px;height:44px;margin:-8px -10px -8px 0;background:none">
                            <span class="bd-ring flex items-center justify-center rounded-full border border-espresso/20 bg-cream" style="width:28px;height:28px">
                                <svg class="bd-chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="#161311" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </span>
                        </button>
                    </div>
                </div>
            </div>
            <button id="confirm-btn" type="button" onclick="dispatchWhatsApp()" class="w-full py-4 bg-soot text-cream border border-gold/75 hover:bg-gold hover:text-espresso rounded-full text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] font-bold transition-all duration-300 flex items-center justify-center gap-3 shadow-xl whitespace-nowrap">
    <i class="ic-w text-lg text-[#25D366]" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-whatsapp"/></svg></i>
    <span id="confirm-btn-label">Checkout</span>
</button>
<button type="button" onclick="askBagQuestion()" class="w-full py-2.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-espresso/70 hover:text-gold transition-colors flex items-center justify-center gap-2">
    <i class="ic-w text-sm" aria-hidden="true"><svg class="ic" viewBox="0 0 512 512" width="1em" height="1em" focusable="false"><use href="#ic-comment-dots"/></svg></i>
    <span>Questions? <span class="underline underline-offset-4">Chat with us</span></span>
</button>
<p id="bag-terms" class="text-center text-espresso/70" style="font-size:11px;line-height:1.4;margin-top:-4px">By checking out you agree to our <a href="terms.html" target="_blank" rel="noopener" class="underline">Terms</a> and <a href="returns.html" target="_blank" rel="noopener" class="underline">Returns</a>.</p> 
       </div>
    </aside>
```

## Footer

### index.html (`index.html:2209:2248`)

```html
    <footer class="bg-espresso text-cream pt-6 sm:pt-8 pb-8 sm:pb-10">
        <div class="max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-14">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 sm:pb-10 line-b-light text-center md:text-left">
                
                <!-- Brand Lockup -->
                <div class="flex items-center justify-center md:justify-start gap-3.5">
                    <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" loading="lazy" decoding="async" data-src="logo.svg" width="64" height="64" alt="Elora Beauty Icon" class="h-14 sm:h-16 w-auto">
                    <div class="text-left">
                        <span class="font-playfair text-xl sm:text-2xl tracking-[0.18em] font-bold block leading-none">ELORA</span>
                        <span class="text-[11px] uppercase tracking-[0.4em] text-cream/60 block mt-1">BEAUTY</span>
                        <span class="font-greatvibes text-gold text-xl block mt-0.5">by Rabi</span>
                    </div>
                </div>

                <!-- WhatsApp Concierge -->
                <div class="text-center">
                    <span class="text-[11px] uppercase tracking-[0.28em] text-cream/40 block mb-2">WhatsApp Concierge</span>
                    <a href="https://wa.me/923332952456" target="_blank" rel="noopener noreferrer" class="text-sm text-cream hover:text-gold transition-colors tracking-[0.2em] font-medium no-underline inline-flex items-center gap-2.5">
                        <i class="ic-w text-gold text-lg" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-whatsapp"/></svg></i> <span data-elora="phone">+92 333 2952456</span>
                    </a>
                </div>

                <!-- Social Icons -->
                <div class="flex items-center justify-center md:justify-end gap-6">
                    <a href="https://www.instagram.com/elorabeautybyrabi?mdxt=MTludmo0MXFrbXNuOQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="text-cream/60 hover:text-gold transition-colors text-xl no-underline"><i class="ic-w" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-instagram"/></svg></i></a>
                    <a href="https://www.facebook.com/profile.php?id=61595889053274" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="text-cream/60 hover:text-gold transition-colors text-xl no-underline"><i class="ic-w" aria-hidden="true"><svg class="ic" viewBox="0 0 320 512" width="0.625em" height="1em" focusable="false"><use href="#ic-facebook-f"/></svg></i></a>
                    <a href="https://www.tiktok.com/@rabi.khan0021?lang=en-GB" target="_blank" rel="noopener noreferrer" aria-label="TikTok" class="text-cream/60 hover:text-gold transition-colors text-xl no-underline"><i class="ic-w" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-tiktok"/></svg></i></a>
                </div>

            </div>
            <nav class="legal-links" aria-label="Policies">
                <a href="privacy.html">Privacy</a>
                <a href="returns.html">Returns &amp; exchanges</a>
                <a href="terms.html">Terms</a>
            </nav>
            <div class="pt-6 text-center text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.25em] text-cream/35">
                &copy; 2026 Elora Beauty by Rabi. Handcrafted in Pakistan. All rights reserved.
            </div>
        </div>
    </footer>
```

## Floating WhatsApp button + mobile sticky buy bar

### index.html (`index.html:2251:2271`)

```html
    <a id="floating-wa" href="https://wa.me/923332952456?text=Hello%20Elora%20Beauty%20by%20Rabi,%20I%20have%20a%20question%20about%20your%20products." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" class="group fixed right-4 sm:right-6 bottom-5 z-30 w-12 h-12 sm:w-14 sm:h-14 sm:hover:w-auto sm:hover:px-5 rounded-full bg-[#25D366] text-white border border-white/25 shadow-2xl flex items-center justify-center gap-0 transition-all duration-500 translate-y-20 opacity-0 pointer-events-none no-underline">
        <i class="ic-w text-2xl text-white leading-none transition-transform duration-300 group-hover:scale-110" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-whatsapp"/></svg></i>
        <span class="hidden sm:inline-block max-w-0 overflow-hidden sm:group-hover:max-w-[140px] sm:group-hover:ml-2.5 transition-all duration-300 text-[10px] uppercase tracking-[0.2em] font-bold text-white whitespace-nowrap">
            Chat with us
        </span>
    </a>

    <!-- SMART FLOATING MOBILE CHECKOUT BAR (Appears Only After Adding an Item) -->
    <div id="mobile-buybar" class="lg:hidden fixed bottom-0 inset-x-0 z-30 translate-y-full transition-transform duration-300 bg-cream/95 backdrop-blur-md border-t border-espresso/15 px-4 pt-3 flex items-center justify-between gap-3 shadow-2xl" style="padding-bottom:calc(.75rem + env(safe-area-inset-bottom))">
        <div>
            <span id="buybar-summary" class="block text-[10px] uppercase tracking-[0.14em] text-espresso/65 font-bold">1 Item in Ritual Bag</span>
            <span id="buybar-total" class="font-playfair text-lg font-bold text-espresso">Rs. 1,850</span>
		<span class="text-[10px] uppercase tracking-[0.14em] text-espresso/60 font-bold ml-1">+ delivery</span>
        </div>
        <button id="mobile-buybar-btn" onclick="openBag()" class="h-11 px-5 rounded-full bg-soot text-cream border border-gold/75 active:bg-gold active:text-espresso text-[10px] uppercase tracking-[0.16em] font-bold flex items-center gap-2 shadow-md transition-shadow duration-300">
            <i class="ic-w text-sm text-[#25D366]" aria-hidden="true"><svg class="ic" viewBox="0 0 448 512" width="0.875em" height="1em" focusable="false"><use href="#ic-whatsapp"/></svg></i>
            <span>Checkout</span>
            <span id="buybar-count" class="text-gold font-bold">(1)</span>
        </button>
    </div>
<!-- SCRIPTS -->
```
