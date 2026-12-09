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
