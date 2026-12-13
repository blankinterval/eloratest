@echo off
REM 1. Copies the shop settings (prices, fees, WhatsApp number) into every page.
REM 2. Rebuilds the Tailwind CSS from index.html and copies it into index.html.
REM Run in the folder that holds index.html. Needs Node.js.
node apply-settings.js
if errorlevel 1 goto end
call npx tailwindcss@3.4.17 -c tailwind.config.js -i input.css -o tailwind.min.css --minify
if errorlevel 1 goto end
node inline-css.js
:end
pause
