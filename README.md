# My Personal Portfolio 
This is my personal portfolio website. I built it using HTML5, CSS, and JavaScript, with some jQuery for interactivity. 

## Features
- I used semantic HTML (`header`, `nav`, `section`, `article`, `footer`)
- The site has global navigation across **Home**, **Profile**, **CV**, **Education & Technical Expertise**, **Projects**, **Contact**
- I embedded Google Maps in the Contact page and an optional CV PDF in the CV page
- I added interactive elements such as:
  - A dynamic greeting based on the time of day
  - A slideshow of my RSET moments
  - A contact form with validation (using `mailto:` for fallback)
  - A jQuery-powered Projects gallery where clicking a thumbnail updates the preview
- External data integrations:
  - **Dev.to** Articles via API (with RSS fallback)
  - **OpenWeatherMap** current weather widget

## Live Demo

Once deployed, my site will be available at:
https://elsavarghese.github.io

## Project Structure

This is the folder structure I used for my project.

```
.
├── index.html
├── profile.html
├── cv.html
├── education.html
├── projects.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── images/
│   ├── profile.jpg
│   ├── project1.jpg
│   ├── project2.jpg
│   ├── rset1.jpg
│   ├── rset2.jpg
│   └── rset3.jpg
└── assets/
    └── cv.pdf   (optional; replace with your file)
```

## Setup

In `js/script.js`, I have a small config section where I can set:
- My Dev.to username (for fetching articles)
- My OpenWeatherMap API key
- My contact email (for the `mailto:` form)


## Deploy on GitHub Pages

I deployed my portfolio using GitHub Pages.
The steps I followed were:

1. Created a repository named elsavarghese.github.io
2. Uploaded my project files
3. Enabled GitHub Pages in the repository settings
4. Now it’s live at https://elsavarghese.github.io.io`.


## How It Works

### Dev.to Feed
- I fetch my latest articles using their API, and use an RSS fallback if the API fails.

### jQuery Projects Gallery
- Thumbnails (`.thumb`) store title/description/image in `data-*` attributes.
- A click handler updates the main preview area (`#project-title`, `#project-description`, `#project-image`).

### Weather (OpenWeatherMap)
- Input a city and click **Get Weather**.
- `fetch()` the Current Weather endpoint, display city, temperature (°C), description, and icon.
- Errors (invalid city, network) are shown inline.

### Contact Form
- Client-side validation (name, email format, message length).
- No backend; uses `mailto:` as a simple delivery method (works with a configured email client).

## Notes

- I chose to build this portfolio from scratch instead of using a heavy template, so that I could fully control the design.
- All pages share the same header and footer for consistency.
- The layout is responsive using CSS grid and flexbox..
