@echo off
REM Rebuilds the Tailwind CSS from index.html and copies it into index.html. Run in the folder that holds index.html.
call npx tailwindcss@3.4.17 -c tailwind.config.js -i input.css -o tailwind.min.css --minify
if errorlevel 1 goto end
node inline-css.js
:end
pause
