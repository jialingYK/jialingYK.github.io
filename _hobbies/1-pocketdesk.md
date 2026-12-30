---
title: "PocketDesk: My Personal Desk Assistant"
show: true
order: 1
# Photos of the real device. To show it in its printed shell later, add new files and change `src` and `alt` here.
photos:
- src: /images/pocketdesk/device-clock.jpg
  caption: "The real device"
  alt: A small touch display on a black circuit board, showing a pixel Christmas tree, a cat, and the time
- src: /images/pocketdesk/device-jamie.jpg
  caption: "Tap the screen to chat"
  alt: The same display showing Jamie, a girl in a red scarf, with buttons to tap in Chinese
# Screens from my own version, filled with test data and translated for this page. Use a new filename when replacing an image.
# `still` replaces the animation for visitors who turn motion off.
screenshots:
- src: /images/pocketdesk/clocks.webp
  still: /images/pocketdesk/clocks-still.webp
  caption: "Clocks"
  alt: A Christmas tree clock with fireworks, a clock with a cartoon girl, and a fish tank clock
- src: /images/pocketdesk/everyday.webp
  still: /images/pocketdesk/everyday-still.webp
  caption: "Shortcuts, to-dos, calendar"
  alt: A grid of app shortcuts, a to-do list being ticked off, and a calendar
- src: /images/pocketdesk/jamie-pops-up.webp
  still: /images/pocketdesk/jamie-pops-up-still.webp
  caption: "Task done? Jamie pops up"
  alt: A laptop finishes running tests, then the small display lights up and Jamie shows the answer
- src: /images/pocketdesk/games.webp
  still: /images/pocketdesk/games-still.webp
  caption: "Games"
  alt: A murder mystery on a night train, a witness by the fireplace, and a cat being petted and fed
---
<p>
    PocketDesk is a personal assistant on a small ESP32 touch display that sits next to my keyboard. It keeps an eye on Claude and Codex while they work,
    tells me when one of them finishes or needs a decision, and shows me the answer without switching windows.
    It also keeps my to-dos and focus timer, and has a few games for the evening.
</p>
<div class="row">
    {% for photo in page.photos %}
    <div class="col-md-6 mb-3">
        <img src="{{ photo.src | relative_url }}" class="img-fluid rounded w-100 media-tile bg-transparent" alt="{{ photo.alt }}" loading="lazy">
        <p class="small text-muted text-center mt-1 mb-0">{{ photo.caption }}</p>
    </div>
    {% endfor %}
    {% for shot in page.screenshots %}
    <div class="col-md-6 mb-3">
        <picture>
            <source media="(prefers-reduced-motion: reduce)" srcset="{{ shot.still | relative_url }}">
            <img src="{{ shot.src | relative_url }}" class="img-fluid rounded w-100 media-tile" alt="{{ shot.alt }}" loading="lazy">
        </picture>
        <p class="small text-muted text-center mt-1 mb-0">{{ shot.caption }}</p>
    </div>
    {% endfor %}
</div>
