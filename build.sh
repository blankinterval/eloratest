#!/bin/sh
# 1. Copies the shop settings (prices, fees, WhatsApp number) into every page.
# 2. Rebuilds the Tailwind CSS from index.html and copies it into index.html.
# Run in the folder that holds index.html. Needs Node.js.
set -e
node apply-settings.js
npx tailwindcss@3.4.17 -c tailwind.config.js -i input.css -o tailwind.min.css --minify
node inline-css.js
