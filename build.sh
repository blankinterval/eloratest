#!/bin/sh
# Rebuilds the Tailwind CSS from index.html and copies it into index.html. Run in the folder that holds index.html.
set -e
npx tailwindcss@3.4.17 -c tailwind.config.js -i input.css -o tailwind.min.css --minify
node inline-css.js
