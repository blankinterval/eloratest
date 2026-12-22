# Extractable components

Project: Elora Beauty by Rabi (elorabyrabi.store). Static one-page shop, no framework: hand-written HTML + Tailwind 3.4 (built CSS inlined in index.html <style id="tailwind">) + vanilla JS. Cloudflare Pages + Pages Functions (functions/api/order.js) + D1. Checkout = WhatsApp cash-on-delivery order.

#### Layout Components

## SiteHeader
- Source: `index.html:1009:1043`
- Category: layout
- Description: Fixed header: logo (logo.svg), desktop nav (Shop, Process, Ingredients, Story, FAQ), bag button with count, menu button
- Extractable props: bagCount (number, default: 0), scrolled (boolean, default: false)
- Hardcoded: logo, nav labels, icons, all CSS

## SiteFooter
- Source: `index.html:2209:2248`
- Category: layout
- Description: Dark footer with logo, contact (WhatsApp), social icons, policy links, copyright
- Extractable props: none
- Hardcoded: all

## MobileBuyBar
- Source: `index.html:2259:2271`
- Category: layout
- Description: Phone-only sticky bar with product name, price and add-to-bag
- Extractable props: visible (boolean, default: true)
- Hardcoded: text, CSS

#### Basic Components

## ProductCard (phone)
- Source: `index.html:1338:1422`
- Category: basic
- Description: Photo gallery, name, price with struck set price, Benefits/Ingredients/How-to tabs, chips, add-to-bag that turns into a stepper
- Extractable props: inBag (number, default: 0), activeTab (string, default: "benefits")

## ReviewCard
- Source: `index.html:2020:2050`
- Category: basic
- Description: Customer photo, stars, quote, name/city
- Extractable props: none

## BagDrawer
- Source: `index.html:1080:1164` + `index.html:3489:3594`
- Category: basic
- Description: Cart lines with steppers, delivery form (name, phone, city, address), pinned total and Checkout
- Extractable props: itemCount (number, default: 1)
