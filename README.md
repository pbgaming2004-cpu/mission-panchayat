# Mission Panchayat

A responsive, framework-free study-material library built with HTML, CSS, vanilla JavaScript, and Mozilla PDF.js.

## Run locally

The simplest option on Windows is to double-click `Start Mission Panchayat.cmd`. It opens the site at `http://localhost:8080` automatically; leave the command window open while using the site. No extension or installation is required.

You can also serve the folder through any static web server, then open `index.html`.

## Add your materials

Edit `assets/js/data.js`. Each record in `documents` contains the display metadata and a `url` field. Point `url` to a publicly accessible direct PDF URL (for example, an object hosted on Cloudflare R2). The host must permit cross-origin requests so PDF.js can load it.

## Included features

- Home, category, favorites, and recent-material views
- Instant title/subject/keyword search
- Local favorites, recent documents, reading progress, and theme preference
- PDF.js reader with zoom, page navigation, thumbnails, document search, download, print, fullscreen, and keyboard controls
- Responsive layout and dark mode

The current document URLs are demonstration sources and should be replaced before publishing.
