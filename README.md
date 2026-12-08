# Testimonial Slider UI Upgrade — Runnable Project

Recreation of the uploaded **“Testimonial Slider UI Upgrade — HTML | CSS | JS”** video.

## Video UI observed
- Basic testimonial slider in a white bordered panel.
- Gold five-star rating, quote, circular avatar, name and job title.
- Previous/next arrow buttons and centered pagination dots.
- Premium slider with a centered front card and two angled, faded cards behind it.
- Premium card shows `CLIENT STORY / 01`, five stars, quote and author.
- Premium footer shows current slide count (`01 / 03`) and previous/next controls.
- Visible featured testimonial: Sarah Mitchell — Brand Director.
- Visible quote: “An exceptional experience and a result that exceeded every expectation.”

## Features in this project
- Both sliders work independently.
- Previous and next controls wrap around the 3 testimonial records.
- Basic pagination dots jump to a specific testimonial.
- Premium side cards update to show the adjacent stories.
- Responsive mobile layout.
- No build step or package installation.

## Run
1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Project structure

```text
testimonial-slider-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Readable source snippets from the video

The visible HTML editor panel shows this structure:

```html
<div class="premium-slider">
  <div class="premium-stage">
    <article class="premium-card">
      <div class="premium-card-inner">
        <div class="premium-top">
          <span>CLIENT STORY / 01</span>
          <i class="fa-solid fa-star"></i>
        </div>
        <p class="premium-quote"></p>
        <div class="premium-client"></div>
      </div>
    </article>
  </div>
  <div class="premium-footer">
    <span class="premium-counter"></span>
    <div class="premium-controls"></div>
  </div>
</div>
```

Readable CSS from the visible editor panel:

```css
.premium-card {
  transform-style: preserve-3d;
  backface-visibility: hidden;
  will-change: transform, opacity;
}

.premium-card.active {
  filter: blur(1px);
  transform: translate3d(-125px, 0px, -80px)
    rotateY(-3deg) rotateZ(27deg) scale(.78, .78);
}

.premium-card .premium-card-inner {
  background: linear-gradient(145deg, rgba(255,255,255,.12),
    rgba(255,255,255,.45)), #fff;
  box-shadow: 0 28px 55px rgba(0,0,0,.22),
    inset 0 0 0 1px rgba(255,255,255,.55);
  transition: transform 0.25s ease;
}
```

Readable JavaScript animation snippets from the video:

```javascript
gsap.from(".premium-card", {
  opacity: 0, y: 40, rotateY: 15, scale: .9,
  stagger: .15, duration: 1, ease: "power3.out"
});

gsap.to(".premium-card", {
  y: -5, duration: 2, repeat: -1, yoyo: true,
  stagger: .2, ease: "sine.inOut"
});
```

The small editor panels do not expose every character clearly. The snippets above preserve
the legible structure and styling patterns; the complete slider logic in this project is a
working recreation, not a byte-for-byte copy of the original creator's files.
