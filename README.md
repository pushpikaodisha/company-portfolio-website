# Company Portfolio Website

A responsive, multi-page corporate and service portfolio website built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript**, including dark/light mode, animated KPI counters, and an interactive Project Cost Estimator.

![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Preview

![Company Portfolio Website Preview](docs/preview.png)

## Key Features

- **Interactive Project Cost Estimator (`services.html`)**: Dynamically estimates project budget ranges by service type, page count, and delivery timeline.
- **Animated Metrics & Scroll Progress**: Top reading scroll progress bar, animated KPI counters (`150+`, `50+`, `99%`), and typing hero subtitle.
- **Filterable Case Studies**: Category-based portfolio filtering and responsive 4/2/1-column grids.
- **Accessibility & Theme Persistence**: Skip navigation link, ARIA labels, dark/light toggle, and mobile navigation drawer.

## Tech Stack

- **Frontend**: HTML5, CSS3 (`style.css`, `responsive.css`, `animations.css`), Vanilla JavaScript (ES6+)
- **Structured Data**: OpenGraph, Twitter Card, and JSON-LD Organization metadata

## Quick Start

```bash
git clone https://github.com/pushpikaodisha/company-portfolio-website.git
cd company-portfolio-website
python -m http.server 8080
```

## Project Structure

```text
company-portfolio-website/
├── css/
│   ├── animations.css
│   ├── responsive.css
│   └── style.css
├── docs/
│   └── preview.png
├── js/
│   ├── animations.js
│   ├── contact.js
│   ├── main.js
│   └── portfolio.js
├── about.html
├── blog.html
├── contact.html
├── index.html
├── portfolio.html
├── README.md
├── services.html
└── testimonials.html
```

## License

This project is licensed under the [MIT License](LICENSE).
